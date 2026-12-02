import { sendQuoteEmail } from '../server/mailer.js';

const COUNTRY_NAMES = {
  SG: 'Singapore',
  CN: 'China',
};

const rateBuckets = new Map();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 8;

function getBlockedCountries() {
  const raw = process.env.BLOCKED_COUNTRIES || 'SG,CN';
  return new Set(
    raw
      .split(',')
      .map((c) => c.trim().toUpperCase())
      .filter(Boolean)
  );
}

function getClientIp(req) {
  const cfIp = req.headers['cf-connecting-ip'];
  const xff = req.headers['x-forwarded-for'];
  const realIp = req.headers['x-real-ip'];

  let ip =
    (typeof cfIp === 'string' && cfIp.trim()) ||
    (typeof xff === 'string' && xff.split(',')[0].trim()) ||
    (typeof realIp === 'string' && realIp.trim()) ||
    req.socket?.remoteAddress ||
    '';

  if (ip.startsWith('::ffff:')) {
    ip = ip.slice(7);
  }
  return ip;
}

function detectCountryHeader(req) {
  const proxyCountry =
    req.headers['x-vercel-ip-country'] ||
    req.headers['cf-ipcountry'] ||
    req.headers['cloudfront-viewer-country'] ||
    req.headers['fastly-client-country'] ||
    req.headers['x-country-code'];

  if (typeof proxyCountry === 'string') {
    const code = proxyCountry.trim().toUpperCase();
    if (code && code.length === 2 && code !== 'XX' && code !== 'T1') {
      return code;
    }
  }
  return null;
}

function checkRateLimit(ip) {
  const now = Date.now();
  const key = ip || 'unknown';
  const timestamps = (rateBuckets.get(key) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(key, timestamps);
    return false;
  }
  timestamps.push(now);
  rateBuckets.set(key, timestamps);
  return true;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  try {
    const clientIp = getClientIp(req);
    const clientCountry = detectCountryHeader(req);
    const blocked = getBlockedCountries();

    if (clientCountry && blocked.has(clientCountry)) {
      const countryLabel = COUNTRY_NAMES[clientCountry] || clientCountry;
      return res.status(403).json({
        ok: false,
        code: 'GEO_BLOCKED',
        error: `Access and form submissions are not available from ${countryLabel}.`,
      });
    }

    if (!checkRateLimit(clientIp)) {
      return res.status(429).json({
        ok: false,
        error: 'Too many requests. Please wait a few minutes or call (267) 978-0263.',
      });
    }

    let body = req.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch {
        body = {};
      }
    }

    const {
      name = '',
      phone = '',
      email = '',
      zip_code = '',
      message = '',
      website = '',
      formLoadedAt,
      formSource = 'Contact Form',
      pageUrl = '',
    } = body || {};

    if (typeof website === 'string' && website.trim().length > 0) {
      return res.status(400).json({ ok: false, error: 'Automated submission detected.' });
    }

    if (typeof formLoadedAt === 'number' && Date.now() - formLoadedAt < 1500) {
      return res.status(400).json({
        ok: false,
        error: 'Please take a moment to review your message and try again.',
      });
    }

    const cleanName = String(name).trim().slice(0, 120);
    const cleanPhone = String(phone).trim().slice(0, 40);
    const cleanEmail = String(email).trim().slice(0, 160);
    const cleanZip = String(zip_code).trim().slice(0, 20);
    const cleanMessage = String(message).trim().slice(0, 4000);

    if (!cleanPhone) {
      return res.status(400).json({ ok: false, field: 'phone', error: 'Phone is required.' });
    }
    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return res
        .status(400)
        .json({ ok: false, field: 'email', error: 'Please enter a valid email address.' });
    }
    if (!cleanMessage) {
      return res.status(400).json({ ok: false, field: 'message', error: 'Message is required.' });
    }

    await sendQuoteEmail({
      name: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      zip_code: cleanZip,
      message: cleanMessage,
      formSource: String(formSource).slice(0, 80),
      pageUrl: String(pageUrl).slice(0, 300),
      clientIp,
      clientCountry,
    });

    return res.status(200).json({ ok: true, message: 'Your submission was successful.' });
  } catch (err) {
    console.error('Vercel API form delivery error:', err?.message || err);
    return res.status(500).json({
      ok: false,
      error: 'Unable to send your message right now. Please call (267) 978-0263.',
    });
  }
}
