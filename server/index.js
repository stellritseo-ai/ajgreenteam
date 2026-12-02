import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { existsSync } from 'fs';
import { geoBlockMiddleware } from './geoBlock.js';
import { createCaptchaChallenge, verifyCaptchaChallenge } from './captcha.js';
import { sendQuoteEmail } from './mailer.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '..', 'dist');

const app = express();
const PORT = Number(process.env.PORT || 3001);

app.set('trust proxy', true);
app.use(express.json({ limit: '32kb' }));

// Block visitors from restricted countries (SG = Singapore, CN = China)
app.use(geoBlockMiddleware);

// Lightweight in-memory sliding-window rate limiter per IP
const rateBuckets = new Map();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 8;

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

app.get('/api/health', (req, res) => {
  res.json({ ok: true, status: 'healthy' });
});

app.get('/api/captcha', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const challenge = createCaptchaChallenge();
  res.json({ ok: true, ...challenge });
});

app.post('/api/contact', async (req, res) => {
  try {
    const ip = req.clientIp;
    if (!checkRateLimit(ip)) {
      return res.status(429).json({
        ok: false,
        error: 'Too many requests. Please wait a few minutes or call (267) 978-0263.',
      });
    }

    const {
      name = '',
      phone = '',
      email = '',
      zip_code = '',
      message = '',
      website = '', // Honeypot trap field
      formLoadedAt,
      captchaToken = '',
      captchaAnswer = '',
      formSource = 'Contact Form',
      pageUrl = '',
    } = req.body || {};

    // Bot honeypot check — silently reject automated bots filling hidden fields
    if (typeof website === 'string' && website.trim().length > 0) {
      return res.status(400).json({
        ok: false,
        error: 'Automated submission detected.',
      });
    }

    // Reject impossibly fast automated submissions (< 1.5s after form render)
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

    // Verify server-signed SVG CAPTCHA
    const captchaResult = verifyCaptchaChallenge(captchaToken, captchaAnswer);
    if (!captchaResult.valid) {
      return res.status(400).json({
        ok: false,
        field: 'captcha',
        error: captchaResult.reason,
      });
    }

    await sendQuoteEmail({
      name: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      zip_code: cleanZip,
      message: cleanMessage,
      formSource: String(formSource).slice(0, 80),
      pageUrl: String(pageUrl).slice(0, 300),
      clientIp: req.clientIp,
      clientCountry: req.clientCountry,
    });

    return res.json({ ok: true, message: 'Your submission was successful.' });
  } catch (err) {
    console.error('Form delivery error:', err?.message || err);
    return res.status(500).json({
      ok: false,
      error: 'Unable to send your message right now. Please call (267) 978-0263.',
    });
  }
});

// Serve built React app in production
if (existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('/{*splat}', (req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`AJ Green Team API server listening on http://localhost:${PORT}`);
});
