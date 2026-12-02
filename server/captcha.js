import crypto from 'crypto';

// Excluded ambiguous characters: 0, O, 1, I, L
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const CAPTCHA_LENGTH = 5;
const CAPTCHA_TTL_MS = 10 * 60 * 1000; // 10 minutes

const usedNonces = new Map();

function getSecret() {
  return process.env.CAPTCHA_SECRET || 'fallback-dev-captcha-secret-change-in-env';
}

function pruneExpiredNonces() {
  const now = Date.now();
  for (const [nonce, exp] of usedNonces.entries()) {
    if (exp <= now) {
      usedNonces.delete(nonce);
    }
  }
}

function randomCode() {
  const bytes = crypto.randomBytes(CAPTCHA_LENGTH);
  let code = '';
  for (let i = 0; i < CAPTCHA_LENGTH; i++) {
    code += ALPHABET[bytes[i] % ALPHABET.length];
  }
  return code;
}

function hashAnswer(answer, nonce) {
  return crypto
    .createHmac('sha256', getSecret())
    .update(`${nonce}:${answer.trim().toUpperCase()}`)
    .digest('hex');
}

function signPayload(payloadB64) {
  return crypto.createHmac('sha256', getSecret()).update(payloadB64).digest('base64url');
}

function buildCaptchaSvg(code) {
  const width = 186;
  const height = 56;
  const colors = ['#078000', '#0b1712', '#1f5b3f', '#124a2c', '#2c6b4d'];

  // Subtle background interference curves
  const curves = Array.from({ length: 4 }, () => {
    const x1 = crypto.randomInt(0, 40);
    const y1 = crypto.randomInt(6, height - 6);
    const cx = crypto.randomInt(50, width - 50);
    const cy = crypto.randomInt(2, height - 2);
    const x2 = crypto.randomInt(width - 40, width);
    const y2 = crypto.randomInt(6, height - 6);
    const color = colors[crypto.randomInt(0, colors.length)];
    return `<path d="M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}" fill="none" stroke="${color}" stroke-opacity="0.22" stroke-width="1.5" />`;
  }).join('');

  // Subtle noise dots
  const dots = Array.from({ length: 24 }, () => {
    const cx = crypto.randomInt(6, width - 6);
    const cy = crypto.randomInt(6, height - 6);
    const r = (crypto.randomInt(10, 22) / 10).toFixed(1);
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#37755c" fill-opacity="0.25" />`;
  }).join('');

  // Jittered & rotated characters
  const chars = code
    .split('')
    .map((ch, idx) => {
      const x = 22 + idx * 32 + crypto.randomInt(-3, 4);
      const y = 37 + crypto.randomInt(-4, 5);
      const rot = crypto.randomInt(-16, 17);
      const size = crypto.randomInt(25, 30);
      const fill = colors[crypto.randomInt(0, colors.length)];
      return `<text x="${x}" y="${y}" fill="${fill}" font-family="Verdana, Arial, sans-serif" font-size="${size}" font-weight="700" transform="rotate(${rot} ${x} ${y})">${ch}</text>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Security verification code">
  <defs>
    <linearGradient id="cg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f8fbec" />
      <stop offset="100%" stop-color="#e8f3d2" />
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" rx="10" fill="url(#cg)" />
  ${dots}
  ${curves}
  ${chars}
</svg>`;
}

export function createCaptchaChallenge() {
  pruneExpiredNonces();
  const code = randomCode();
  const nonce = crypto.randomBytes(12).toString('hex');
  const exp = Date.now() + CAPTCHA_TTL_MS;
  const hash = hashAnswer(code, nonce);

  const payloadB64 = Buffer.from(JSON.stringify({ nonce, exp, hash })).toString('base64url');
  const sig = signPayload(payloadB64);
  const token = `${payloadB64}.${sig}`;
  const svg = buildCaptchaSvg(code);

  return {
    token,
    image: `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`,
    expiresInMs: CAPTCHA_TTL_MS,
  };
}

export function verifyCaptchaChallenge(token, userAnswer) {
  pruneExpiredNonces();

  if (typeof token !== 'string' || typeof userAnswer !== 'string') {
    return { valid: false, reason: 'Please enter the security code.' };
  }

  const trimmed = userAnswer.trim().toUpperCase();
  if (!trimmed) {
    return { valid: false, reason: 'Please enter the security code.' };
  }

  const parts = token.split('.');
  if (parts.length !== 2) {
    return { valid: false, reason: 'Security code is invalid. Please refresh and try again.' };
  }

  const [payloadB64, providedSig] = parts;
  const expectedSig = signPayload(payloadB64);

  const sigBufA = Buffer.from(providedSig);
  const sigBufB = Buffer.from(expectedSig);
  if (sigBufA.length !== sigBufB.length || !crypto.timingSafeEqual(sigBufA, sigBufB)) {
    return { valid: false, reason: 'Security code is invalid. Please refresh and try again.' };
  }

  let payload;
  try {
    payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
  } catch {
    return { valid: false, reason: 'Security code is invalid. Please refresh and try again.' };
  }

  if (!payload?.nonce || !payload?.exp || !payload?.hash) {
    return { valid: false, reason: 'Security code is invalid. Please refresh and try again.' };
  }

  if (Date.now() > payload.exp) {
    return { valid: false, reason: 'Security code expired. Please refresh and try again.' };
  }

  if (usedNonces.has(payload.nonce)) {
    return { valid: false, reason: 'Security code already used. Please refresh and try again.' };
  }

  const actualHash = hashAnswer(trimmed, payload.nonce);
  const hashBufA = Buffer.from(actualHash);
  const hashBufB = Buffer.from(payload.hash);
  if (hashBufA.length !== hashBufB.length || !crypto.timingSafeEqual(hashBufA, hashBufB)) {
    return { valid: false, reason: 'Incorrect security code. Please try again.' };
  }

  // Mark nonce as consumed to prevent replay
  usedNonces.set(payload.nonce, payload.exp);
  return { valid: true };
}
