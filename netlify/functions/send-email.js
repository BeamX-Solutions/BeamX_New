// Contact form: emails the team through Resend.
// Env: RESEND_API_KEY, TURNSTILE_SECRET_KEY.
const { Resend } = require('resend');
const { verifyTurnstile, clientIp, rejection } = require('../lib/turnstile.cjs');
const { EMAIL_RE, escapeHtml, json, parseBody } = require('../lib/shared.cjs');

const TO = ['info@beamxsolutions.com', 'obinna.nweke@beamxsolutions.com'];

// Some bots get past Turnstile (e.g. via paid solving services) and fill the
// form with random letters, like the message "emCwMEYevilBGDMjEfV". Real
// messages have spaces; a long single token with several lower-to-upper case
// flips mid-word is a strong spam signal. URLs and emails are left alone.
const looksLikeGibberish = (text) => {
  const value = String(text ?? '').trim();
  if (value.length < 12 || /\s/.test(value) || /[@./:]/.test(value)) return false;
  const caseFlips = (value.match(/[a-z][A-Z]/g) || []).length;
  return caseFlips >= 3;
};

exports.looksLikeGibberish = looksLikeGibberish;

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return json(405, { error: 'Method not allowed' });

  const body = parseBody(event);
  if (!body) return json(400, { error: 'Invalid request' });
  const { name, email, phone, company, interest, message, botField, turnstileToken } = body;

  if (botField) return json(400, { error: 'Bot detected' });
  if (!name || !email || !message) return json(400, { error: 'Name, email and message are required.' });
  if (!EMAIL_RE.test(email)) return json(400, { error: 'Please enter a valid email address.' });
  if (String(message).length > 5000 || String(name).length > 200) return json(400, { error: 'Your message is too long.' });

  // Answer as if it worked so the bot has no signal to adapt to.
  if (looksLikeGibberish(message)) {
    console.warn('Dropped likely spam contact submission (gibberish message).');
    return json(200, { message: 'Email sent successfully' });
  }

  const verification = await verifyTurnstile(turnstileToken, clientIp(event));
  if (!verification.ok) return rejection(verification.reason);

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: 'BeamX Website <admin@beamxsolutions.com>',
      to: TO,
      replyTo: email,
      subject: `Website enquiry (${String(interest || 'General').slice(0, 60)}) from ${String(name).replace(/[\r\n]/g, ' ').slice(0, 200)}`,
      html: `
        <h2>New website enquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone) || '-'}</p>
        <p><strong>Company:</strong> ${escapeHtml(company) || '-'}</p>
        <p><strong>Interested in:</strong> ${escapeHtml(interest) || '-'}</p>
        <p><strong>Where they are and where they want to be:</strong></p>
        <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
      `,
    });
    if (error) {
      console.error('Resend error:', error);
      return json(502, { error: 'We could not send your message. Please email us instead.' });
    }
    return json(200, { message: 'Email sent successfully' });
  } catch (error) {
    console.error('send-email error:', error);
    return json(500, { error: 'Server error. Please try again or email us.' });
  }
};
