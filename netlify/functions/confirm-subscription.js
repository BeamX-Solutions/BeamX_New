// Newsletter sign-up, step 2: the link in the confirmation email lands here.
// Moves the pending subscription into the Resend audience, sends a welcome
// email, then redirects home with ?confirmed=true so the site can say so.
// Env: RESEND_API_KEY, RESEND_AUDIENCE_ID, SUPABASE_URL, SUPABASE_KEY.
const { Resend } = require('resend');
const { createClient } = require('@supabase/supabase-js');
const { FROM, SITE_URL, escapeHtml, delay, retryOnRateLimit, emailLayout, p } = require('../lib/shared.cjs');

// A plain page in BeamX colours for links that don't work.
const page = (statusCode, title, text) => ({
  statusCode,
  headers: { 'Content-Type': 'text/html; charset=utf-8' },
  body: `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | BeamX Solutions</title></head>
  <body style="margin:0;background:#03203d;color:#fff;font-family:Arial,Helvetica,sans-serif;">
    <main style="max-width:560px;margin:0 auto;padding:96px 24px;">
      <h1 style="font-weight:500;font-size:32px;margin:0 0 16px;">${title}</h1>
      <p style="color:#c3d7ea;line-height:1.6;margin:0 0 32px;">${text}</p>
      <a href="${SITE_URL}/" style="display:inline-block;background:#ea6a2e;color:#03203d;padding:14px 20px;border-radius:10px;text-decoration:none;font-weight:bold;">Back to BeamX</a>
    </main>
  </body></html>`,
});

exports.handler = async (event) => {
  const { token, email } = event.queryStringParameters || {};
  if (!token || !email) {
    return page(400, 'That link is incomplete', 'Please use the full link from your confirmation email, or sign up again.');
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

  try {
    const { data: pending, error: dbError } = await supabase
      .from('pending_subscriptions')
      .select('*')
      .eq('email', email)
      .eq('token', token)
      .single();

    if (dbError || !pending) {
      return page(400, 'That link has already been used or is invalid', 'If you have already confirmed, you are all set. Otherwise, please sign up again.');
    }
    if (new Date() > new Date(pending.expires_at)) {
      return page(400, 'That link has expired', 'Confirmation links last 24 hours. Please sign up again and we will send a fresh one.');
    }

    const fullName = `${pending.first_name || ''} ${pending.last_name || ''}`.trim();

    const contact = await retryOnRateLimit(() =>
      resend.contacts.create({
        audienceId: process.env.RESEND_AUDIENCE_ID,
        email: pending.email,
        firstName: pending.first_name,
        lastName: pending.last_name,
        unsubscribed: false,
      }),
    );
    if (!contact.data) throw new Error(`Add contact failed: ${JSON.stringify(contact.error)}`);

    await delay(1000); // Resend rate limit

    const unsubscribe = `mailto:unsubscribe-${contact.data.id}@beamxsolutions.com?subject=unsubscribe`;
    await retryOnRateLimit(() =>
      resend.emails.send({
        from: FROM,
        to: pending.email,
        subject: "You're in: welcome to BeamX updates",
        headers: {
          'List-Unsubscribe': `<${unsubscribe}>`,
          'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
        },
        html: emailLayout(`
          <h1 style="font-size: 22px; margin: 0 0 16px;">Welcome${fullName ? `, ${escapeHtml(fullName)}` : ''}</h1>
          ${p("You're subscribed. Here's what to expect from us:")}
          <ul style="color: #3a5675; line-height: 1.6; padding-left: 20px; margin: 0 0 16px;">
            <li>Practical notes on operations, marketing, data and AI for growing businesses</li>
            <li>What we're learning from our consulting work, with real numbers</li>
            <li>Early access to new GDI tools and BeamX events</li>
          </ul>
          ${p('Have a topic you want us to cover? Just reply to this email.')}
          <p style="font-size: 12px; color: #4a6683;"><a href="${unsubscribe}" style="color: #4a6683;">Unsubscribe</a></p>
        `),
      }),
    );

    await supabase.from('pending_subscriptions').delete().eq('id', pending.id);

    return {
      statusCode: 302,
      headers: { Location: `${SITE_URL}/?confirmed=true&name=${encodeURIComponent(pending.first_name || '')}` },
      body: '',
    };
  } catch (error) {
    console.error('confirm-subscription error:', error);
    return page(500, 'We could not confirm your subscription', `Something went wrong on our side. Please try again, or email info@beamxsolutions.com.`);
  }
};
