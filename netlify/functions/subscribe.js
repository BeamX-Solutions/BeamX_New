// Newsletter sign-up, step 1 of double opt-in: stores a pending subscription
// in Supabase and emails a confirmation link (confirm-subscription finishes it).
// Also handles `action: "unsubscribe"`.
// Env: RESEND_API_KEY, RESEND_AUDIENCE_ID, SUPABASE_URL, SUPABASE_KEY, TURNSTILE_SECRET_KEY.
const crypto = require('crypto');
const { Resend } = require('resend');
const { createClient } = require('@supabase/supabase-js');
const { verifyTurnstile, clientIp, rejection } = require('../lib/turnstile.cjs');
const { SITE_URL, FROM, EMAIL_RE, escapeHtml, json, parseBody, retryOnRateLimit, emailLayout, button, p } = require('../lib/shared.cjs');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return json(405, { message: 'Method not allowed' });

  const body = parseBody(event);
  if (!body) return json(400, { message: 'Invalid request' });
  let { firstName = '', lastName = '', email, action, turnstileToken } = body;

  if (!email || !EMAIL_RE.test(email)) return json(400, { message: 'Please enter a valid email address.' });
  if (String(firstName).length > 100 || String(lastName).length > 100) return json(400, { message: 'Name is too long.' });
  const fullName = `${firstName} ${lastName}`.trim();

  const verification = await verifyTurnstile(turnstileToken, clientIp(event));
  if (!verification.ok) return rejection(verification.reason);

  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    if (action === 'unsubscribe') {
      const { data: list } = await retryOnRateLimit(() => resend.contacts.list({ audienceId: process.env.RESEND_AUDIENCE_ID }));
      const contact = list && list.data && list.data.find((c) => c.email.toLowerCase() === email.toLowerCase());
      if (!contact) return json(404, { message: "We couldn't find that email on our list." });

      const res = await retryOnRateLimit(() =>
        resend.contacts.update({ audienceId: process.env.RESEND_AUDIENCE_ID, id: contact.id, unsubscribed: true }),
      );
      if (!res.data) throw new Error(`Unsubscribe failed: ${JSON.stringify(res.error)}`);

      await retryOnRateLimit(() =>
        resend.emails.send({
          from: FROM,
          to: email,
          subject: "You've unsubscribed from BeamX updates",
          html: emailLayout(`
            <h1 style="font-size: 22px; margin: 0 0 16px;">You're unsubscribed${fullName ? `, ${escapeHtml(fullName)}` : ''}</h1>
            ${p(`You won't get any more BeamX updates. Changed your mind? You can sign up again any time at <a href="${SITE_URL}" style="color: #2f6a96;">beamxsolutions.com</a>.`)}
          `),
        }),
      );
      return json(200, { message: "You're unsubscribed. We've sent a confirmation to your inbox." });
    }

    const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);
    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

    const { error: dbError } = await supabase
      .from('pending_subscriptions')
      .insert([{ email, first_name: firstName, last_name: lastName, token, expires_at: expiresAt }]);
    if (dbError) throw new Error(`Supabase insert failed: ${dbError.message}`);

    const confirmUrl = `${SITE_URL}/api/confirm-subscription?token=${token}&email=${encodeURIComponent(email)}`;
    const res = await retryOnRateLimit(() =>
      resend.emails.send({
        from: FROM,
        to: email,
        subject: 'Confirm your BeamX subscription',
        html: emailLayout(`
          <h1 style="font-size: 22px; margin: 0 0 16px;">One click to confirm</h1>
          ${p(`Hello${fullName ? ` ${escapeHtml(fullName)}` : ''},`)}
          ${p('Thanks for signing up for BeamX updates: practical notes on running and growing a business, and early access to new BeamX tools. Please confirm your email address.')}
          <p style="margin: 24px 0;">${button(confirmUrl, 'Confirm my subscription')}</p>
          ${p("This link expires in 24 hours. If you didn't sign up, you can ignore this email.")}
        `),
      }),
    );
    if (!res.data) throw new Error(`Confirmation email failed: ${JSON.stringify(res.error)}`);

    return json(200, { message: 'Check your inbox and click the link to confirm.' });
  } catch (error) {
    console.error('subscribe error:', error);
    return json(500, { message: 'We could not process that right now. Please try again later.' });
  }
};
