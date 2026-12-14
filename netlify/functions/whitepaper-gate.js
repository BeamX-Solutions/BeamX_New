// White paper download: adds the reader to the Resend audience, then emails
// them the PDF link. Env: RESEND_API_KEY, RESEND_AUDIENCE_ID, TURNSTILE_SECRET_KEY,
// and optionally WHITEPAPER_PDF_URL (defaults to the copy in public/downloads).
const { Resend } = require('resend');
const { verifyTurnstile, clientIp, rejection } = require('../lib/turnstile.cjs');
const { FROM, EMAIL_RE, escapeHtml, json, parseBody, emailLayout, button, p } = require('../lib/shared.cjs');

const PDF_URL =
  process.env.WHITEPAPER_PDF_URL || 'https://beamxsolutions.com/downloads/BeamX_White_Paper_February_2026.pdf';
const TITLE = 'Blending Instinct with Intelligence: How AI-Powered Tools Are Reshaping SME Growth in African Markets';

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return json(405, { message: 'Method not allowed' });

  const body = parseBody(event);
  if (!body) return json(400, { message: 'Invalid request' });
  const { firstName, lastName = '', email, turnstileToken } = body;

  if (!firstName || !email) return json(400, { message: 'First name and email are required.' });
  if (!EMAIL_RE.test(email)) return json(400, { message: 'Please enter a valid email address.' });

  const verification = await verifyTurnstile(turnstileToken, clientIp(event));
  if (!verification.ok) return rejection(verification.reason);

  const resend = new Resend(process.env.RESEND_API_KEY);

  // Track the reader. Don't block the email if this fails (e.g. already on the list).
  try {
    await resend.contacts.create({
      audienceId: process.env.RESEND_AUDIENCE_ID,
      email,
      firstName,
      lastName,
      unsubscribed: false,
    });
  } catch (err) {
    console.error('whitepaper-gate contact error:', err);
  }

  try {
    const { error } = await resend.emails.send({
      from: FROM,
      to: [email],
      subject: 'Your BeamX white paper: Blending Instinct with Intelligence',
      tags: [{ name: 'source', value: 'whitepaper-download' }],
      html: emailLayout(`
        <h1 style="font-size: 22px; margin: 0 0 16px;">Hi ${escapeHtml(firstName)},</h1>
        ${p(`Thanks for your interest in our white paper, <strong>&ldquo;${TITLE}.&rdquo;</strong>`)}
        <p style="margin: 24px 0;">${button(PDF_URL, 'Download the white paper (PDF)')}</p>
        ${p('Want to talk through what it means for your business? <a href="https://calendly.com/beamxsolutions/connect" style="color: #2f6a96;">Book a free 30-minute call</a> with our team.')}
      `),
    });
    if (error) {
      console.error('whitepaper-gate email error:', error);
      return json(502, { message: 'We could not send the email. Please try again.' });
    }
    return json(200, { message: 'Success', email_sent: true, pdf_url: PDF_URL });
  } catch (err) {
    console.error('whitepaper-gate error:', err);
    return json(500, { message: 'Something went wrong. Please try again.' });
  }
};
