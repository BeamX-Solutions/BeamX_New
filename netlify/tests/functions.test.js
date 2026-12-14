// Tests for the Netlify functions' validation paths. Nothing here reaches
// Resend, Supabase or Cloudflare: every request is rejected before that, or
// fetch is stubbed.
import { describe, it, expect, vi, afterEach } from 'vitest';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const shared = require('../lib/shared.cjs');
const turnstile = require('../lib/turnstile.cjs');
const sendEmail = require('../functions/send-email.js');
const subscribe = require('../functions/subscribe.js');
const whitepaper = require('../functions/whitepaper-gate.js');

const post = (body) => ({ httpMethod: 'POST', headers: {}, body: JSON.stringify(body) });
const parse = (res) => JSON.parse(res.body);

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe('shared helpers', () => {
  it('escapes HTML', () => {
    expect(shared.escapeHtml(`<a href="x">'&'</a>`)).toBe('&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;');
    expect(shared.escapeHtml(undefined)).toBe('');
  });

  it('parses bodies and returns null on bad JSON', () => {
    expect(shared.parseBody({ body: '{"a":1}' })).toEqual({ a: 1 });
    expect(shared.parseBody({})).toEqual({});
    expect(shared.parseBody({ body: '{nope' })).toBeNull();
  });

  it('validates emails', () => {
    expect(shared.EMAIL_RE.test('a@b.co')).toBe(true);
    expect(shared.EMAIL_RE.test('a@b')).toBe(false);
    expect(shared.EMAIL_RE.test('a b@c.com')).toBe(false);
  });

  it('retries on 429 and then gives up', async () => {
    const fn = vi.fn()
      .mockRejectedValueOnce({ statusCode: 429 })
      .mockResolvedValueOnce('ok');
    await expect(shared.retryOnRateLimit(fn, 3, 1)).resolves.toBe('ok');
    expect(fn).toHaveBeenCalledTimes(2);

    const always = vi.fn().mockRejectedValue({ statusCode: 429 });
    await expect(shared.retryOnRateLimit(always, 2, 1)).rejects.toEqual({ statusCode: 429 });
    expect(always).toHaveBeenCalledTimes(2);
  });

  it('does not retry other errors', async () => {
    const fn = vi.fn().mockRejectedValue(new Error('boom'));
    await expect(shared.retryOnRateLimit(fn, 3, 1)).rejects.toThrow('boom');
    expect(fn).toHaveBeenCalledTimes(1);
  });
});

describe('turnstile', () => {
  it('skips verification when no secret is set', async () => {
    vi.stubEnv('TURNSTILE_SECRET_KEY', '');
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    await expect(turnstile.verifyTurnstile(undefined)).resolves.toEqual({ ok: true, skipped: true });
  });

  it('rejects a missing token', async () => {
    vi.stubEnv('TURNSTILE_SECRET_KEY', 'secret');
    await expect(turnstile.verifyTurnstile('')).resolves.toEqual({ ok: false, reason: 'missing-token' });
  });

  it('accepts what Cloudflare accepts and rejects what it rejects', async () => {
    vi.stubEnv('TURNSTILE_SECRET_KEY', 'secret');
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const fetch = vi.fn()
      .mockResolvedValueOnce({ json: async () => ({ success: true }) })
      .mockResolvedValueOnce({ json: async () => ({ success: false, 'error-codes': ['bad'] }) });
    vi.stubGlobal('fetch', fetch);

    await expect(turnstile.verifyTurnstile('tok', '1.2.3.4')).resolves.toEqual({ ok: true });
    expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({ secret: 'secret', response: 'tok', remoteip: '1.2.3.4' });
    await expect(turnstile.verifyTurnstile('tok')).resolves.toEqual({ ok: false, reason: 'failed-verification' });
  });

  it('fails closed when Cloudflare is unreachable', async () => {
    vi.stubEnv('TURNSTILE_SECRET_KEY', 'secret');
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    await expect(turnstile.verifyTurnstile('tok')).resolves.toEqual({ ok: false, reason: 'verification-unavailable' });
  });

  it('reads the client IP from Netlify headers', () => {
    expect(turnstile.clientIp({ headers: { 'x-nf-client-connection-ip': '9.9.9.9' } })).toBe('9.9.9.9');
    expect(turnstile.clientIp({ headers: { 'x-forwarded-for': '1.1.1.1, 2.2.2.2' } })).toBe('1.1.1.1');
    expect(turnstile.clientIp({ headers: {} })).toBeUndefined();
  });

  it('maps rejection reasons to status codes', () => {
    expect(turnstile.rejection('missing-token').statusCode).toBe(400);
    expect(turnstile.rejection('failed-verification').statusCode).toBe(403);
    expect(parse(turnstile.rejection('verification-unavailable')).message).toMatch(/try again/);
  });
});

describe('send-email', () => {
  const valid = { name: 'Ada', email: 'ada@example.com', message: 'We need better monthly reports.' };

  it('flags gibberish but not real messages', () => {
    expect(sendEmail.looksLikeGibberish('emCwMEYevilBGDMjEfV')).toBe(true);
    expect(sendEmail.looksLikeGibberish('We need help with reporting')).toBe(false);
    expect(sendEmail.looksLikeGibberish('https://ExAmPlE.CoM/AbCdEf')).toBe(false);
    expect(sendEmail.looksLikeGibberish('short')).toBe(false);
    expect(sendEmail.looksLikeGibberish(undefined)).toBe(false);
  });

  it('only accepts POST', async () => {
    expect((await sendEmail.handler({ httpMethod: 'GET' })).statusCode).toBe(405);
  });

  it('rejects bad input', async () => {
    expect((await sendEmail.handler({ httpMethod: 'POST', body: '{bad' })).statusCode).toBe(400);
    expect((await sendEmail.handler(post({ ...valid, botField: 'x' }))).statusCode).toBe(400);
    expect((await sendEmail.handler(post({ ...valid, message: '' }))).statusCode).toBe(400);
    expect((await sendEmail.handler(post({ ...valid, email: 'nope' }))).statusCode).toBe(400);
    expect((await sendEmail.handler(post({ ...valid, message: 'x'.repeat(5001) }))).statusCode).toBe(400);
  });

  it('silently drops gibberish with a 200', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const res = await sendEmail.handler(post({ ...valid, message: 'emCwMEYevilBGDMjEfV' }));
    expect(res.statusCode).toBe(200);
  });

  it('rejects a missing Turnstile token when enforcement is on', async () => {
    vi.stubEnv('TURNSTILE_SECRET_KEY', 'secret');
    expect((await sendEmail.handler(post(valid))).statusCode).toBe(400);
  });
});

describe('subscribe', () => {
  it('only accepts POST', async () => {
    expect((await subscribe.handler({ httpMethod: 'GET' })).statusCode).toBe(405);
  });

  it('rejects bad input', async () => {
    expect((await subscribe.handler(post({ email: 'nope' }))).statusCode).toBe(400);
    expect((await subscribe.handler(post({ email: 'a@b.co', firstName: 'x'.repeat(101) }))).statusCode).toBe(400);
  });

  it('rejects a failed Turnstile check', async () => {
    vi.stubEnv('TURNSTILE_SECRET_KEY', 'secret');
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ json: async () => ({ success: false }) }));
    expect((await subscribe.handler(post({ email: 'a@b.co', turnstileToken: 't' }))).statusCode).toBe(403);
  });
});

describe('whitepaper-gate', () => {
  it('only accepts POST', async () => {
    expect((await whitepaper.handler({ httpMethod: 'GET' })).statusCode).toBe(405);
  });

  it('requires a first name and a valid email', async () => {
    expect((await whitepaper.handler(post({ email: 'a@b.co' }))).statusCode).toBe(400);
    expect((await whitepaper.handler(post({ firstName: 'Ada', email: 'nope' }))).statusCode).toBe(400);
  });
});
