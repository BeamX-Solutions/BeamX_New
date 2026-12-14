// Is this email on the newsletter list? Used by the footer form to offer
// "unsubscribe" instead of "subscribe". Env: RESEND_API_KEY, RESEND_AUDIENCE_ID.
const { Resend } = require('resend');
const { EMAIL_RE, json } = require('../lib/shared.cjs');

exports.handler = async (event) => {
  const { email } = event.queryStringParameters || {};
  if (!email || !EMAIL_RE.test(email)) return json(400, { message: 'A valid email is required' });

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { data } = await resend.contacts.list({ audienceId: process.env.RESEND_AUDIENCE_ID });
    const contact = data && data.data && data.data.find((c) => c.email.toLowerCase() === email.toLowerCase());
    return json(200, { isSubscribed: Boolean(contact && !contact.unsubscribed) });
  } catch (error) {
    console.error('check-subscription error:', error);
    return json(500, { message: 'Could not check subscription status.' });
  }
};
