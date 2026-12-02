import geoip from 'geoip-lite';

const COUNTRY_NAMES = {
  SG: 'Singapore',
  CN: 'China',
};

export function getBlockedCountries() {
  const raw = process.env.BLOCKED_COUNTRIES || 'SG,CN';
  return new Set(
    raw
      .split(',')
      .map((c) => c.trim().toUpperCase())
      .filter(Boolean)
  );
}

export function getClientIp(req) {
  const cfIp = req.headers['cf-connecting-ip'];
  const xff = req.headers['x-forwarded-for'];
  const realIp = req.headers['x-real-ip'];

  let ip =
    (typeof cfIp === 'string' && cfIp.trim()) ||
    (typeof xff === 'string' && xff.split(',')[0].trim()) ||
    (typeof realIp === 'string' && realIp.trim()) ||
    req.ip ||
    req.socket?.remoteAddress ||
    '';

  if (ip.startsWith('::ffff:')) {
    ip = ip.slice(7);
  }
  return ip;
}

export function detectCountry(req) {
  // 1. Trust CDN / reverse-proxy country headers when present
  const proxyCountry =
    req.headers['cf-ipcountry'] ||
    req.headers['x-vercel-ip-country'] ||
    req.headers['cloudfront-viewer-country'] ||
    req.headers['fastly-client-country'] ||
    req.headers['x-country-code'];

  if (typeof proxyCountry === 'string') {
    const code = proxyCountry.trim().toUpperCase();
    if (code && code.length === 2 && code !== 'XX' && code !== 'T1') {
      return code;
    }
  }

  // 2. Local offline IP-to-country lookup via geoip-lite
  const ip = getClientIp(req);
  if (!ip || ip === '127.0.0.1' || ip === '::1') {
    return null;
  }

  const lookup = geoip.lookup(ip);
  return lookup?.country ? lookup.country.toUpperCase() : null;
}

export function geoBlockMiddleware(req, res, next) {
  const blocked = getBlockedCountries();
  const country = detectCountry(req);

  req.clientIp = getClientIp(req);
  req.clientCountry = country;

  if (country && blocked.has(country)) {
    const countryLabel = COUNTRY_NAMES[country] || country;
    if (req.path.startsWith('/api/')) {
      return res.status(403).json({
        ok: false,
        code: 'GEO_BLOCKED',
        error: `Access and form submissions are not available from ${countryLabel}.`,
      });
    }

    return res.status(403).type('html').send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Access Restricted — AJ Green Team</title>
  <style>
    body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: #0b1712; color: #fff; min-height: 100vh; display: grid; place-items: center; padding: 24px; }
    .box { max-width: 480px; background: rgba(255,255,255,0.06); border: 1px solid rgba(182,215,62,0.3); border-radius: 18px; padding: 36px; text-align: center; }
    h1 { margin: 0 0 12px; font-size: 24px; color: #d8f274; }
    p { margin: 0; line-height: 1.6; color: rgba(255,255,255,0.85); }
  </style>
</head>
<body>
  <div class="box">
    <h1>Service Region Restricted</h1>
    <p>Sorry, access from ${countryLabel} is currently restricted. AJ Green Team serves Philadelphia, PA and surrounding areas.</p>
  </div>
</body>
</html>`);
  }

  return next();
}
