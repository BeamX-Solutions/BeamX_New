// Helpers shared by the Netlify functions. Lives outside netlify/functions so
// Netlify does not deploy it as its own endpoint; esbuild bundles it in.

const SITE_URL = process.env.URL || 'https://beamxsolutions.com';
const LOGO_URL = 'https://beamxsolutions.com/assets/logo-colour.png';
const FROM = 'BeamX Solutions <info@beamxsolutions.com>';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[ch]));

const json = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

const parseBody = (event) => {
  try {
    return JSON.parse(event.body || '{}');
  } catch {
    return null;
  }
};

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Resend allows a few requests a second; back off on 429.
const retryOnRateLimit = async (fn, retries = 3, baseDelay = 1000) => {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (error && error.statusCode === 429 && i < retries - 1) {
        await delay(baseDelay * Math.pow(2, i));
        continue;
      }
      throw error;
    }
  }
};

// The shell every BeamX email sits in: logo, content, address footer.
const emailLayout = (inner) => `
  <div style="font-family: Arial, Helvetica, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #03203d;">
    <img src="${LOGO_URL}" alt="BeamX Solutions" style="height: 40px; margin-bottom: 24px;" />
    ${inner}
    <hr style="border: none; border-top: 1px solid #e3ecf4; margin: 32px 0 16px;" />
    <p style="color: #4a6683; font-size: 12px; line-height: 1.5; margin: 0;">
      BeamX Solutions Ltd<br/>
      97 Adeola Odeku Street, 2nd Floor, Union Bank Building, Victoria Island, Lagos, Nigeria<br/>
      <a href="https://beamxsolutions.com" style="color: #4a6683;">beamxsolutions.com</a>
    </p>
  </div>
`;

const button = (href, label) =>
  `<a href="${href}" style="display: inline-block; background: #ea6a2e; color: #03203d; padding: 12px 22px; border-radius: 10px; text-decoration: none; font-weight: bold;">${label}</a>`;

const p = (text) => `<p style="color: #3a5675; line-height: 1.6; margin: 0 0 16px;">${text}</p>`;

module.exports = { SITE_URL, FROM, EMAIL_RE, escapeHtml, json, parseBody, delay, retryOnRateLimit, emailLayout, button, p };
