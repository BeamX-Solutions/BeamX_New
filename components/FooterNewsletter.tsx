"use client";

import { useRef, useState, type FormEvent } from "react";
import { track } from "@/components/Analytics";
import { Turnstile, type TurnstileHandle } from "@/components/Turnstile";
import { isEmail, postJson } from "@/lib/api";

/**
 * The quiet sign-up in the footer. When the email typed is already on the
 * list, the button offers to unsubscribe instead.
 */
export function FooterNewsletter() {
  const turnstile = useRef<TurnstileHandle>(null);
  const [token, setToken] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);

  async function checkEmail(email: string) {
    if (!isEmail(email)) return setSubscribed(false);
    try {
      const res = await fetch(`/api/check-subscription?email=${encodeURIComponent(email)}`);
      const data = await res.json();
      setSubscribed(Boolean(data.isSubscribed));
    } catch {
      setSubscribed(false);
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const email = String(new FormData(form).get("email") ?? "").trim();
    if (!isEmail(email)) return setNote({ ok: false, text: "Please enter a valid email address." });
    if (!token) return setNote({ ok: false, text: "One moment: the spam check is still running." });
    setBusy(true);
    setNote(null);
    try {
      const res = await postJson("subscribe", { email, action: subscribed ? "unsubscribe" : undefined, turnstileToken: token });
      setNote({ ok: true, text: res.message ?? "Done." });
      if (!subscribed) track("newsletter_signup", { location: "footer" });
      form.reset();
      setSubscribed(false);
    } catch (err) {
      setNote({ ok: false, text: (err as Error).message });
    } finally {
      setBusy(false);
      turnstile.current?.reset();
    }
  }

  return (
    <form className="footer-news" onSubmit={onSubmit}>
      <label htmlFor="footer-email">Get BeamX updates by email</label>
      <div className="footer-news-row">
        <input id="footer-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required onBlur={(e) => checkEmail(e.currentTarget.value.trim())} />
        <button className="btn btn-primary btn-sm" type="submit" disabled={busy}>{subscribed ? "Unsubscribe" : "Subscribe"}</button>
      </div>
      <Turnstile ref={turnstile} onVerify={setToken} invisible />
      {note && <p className={`form-status ${note.ok ? "is-ok" : "is-error"}`} role="status">{note.text}</p>}
    </form>
  );
}
