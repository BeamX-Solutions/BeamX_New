"use client";

import { useRef, useState, type FormEvent } from "react";
import { track } from "@/components/Analytics";
import { Turnstile, type TurnstileHandle } from "@/components/Turnstile";
import { isEmail, postJson } from "@/lib/api";
import Link from "next/link";

// Bring the confirmation into view: it replaces a much taller form.
const revealDone = (el: HTMLDivElement | null) => {
  el?.scrollIntoView({ behavior: "smooth", block: "center" });
};

type Status = { kind: "idle" | "sending" | "sent" | "error"; message?: string };

// Posts to the send-email Netlify function, which emails the team through
// Resend. Spam protection: Cloudflare Turnstile, a hidden honeypot field, and a
// server-side filter for random-letter messages.
export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [token, setToken] = useState("");
  const turnstile = useRef<TurnstileHandle>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const get = (k: string) => String(d.get(k) ?? "").trim();

    if (!isEmail(get("email"))) {
      setStatus({ kind: "error", message: "Please enter a valid email address." });
      return;
    }
    if (!token) {
      setStatus({ kind: "error", message: "One moment: the spam check is still running. Try again in a few seconds." });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      await postJson("send-email", {
        name: get("name"),
        email: get("email"),
        phone: get("phone"),
        company: get("company"),
        interest: get("interest"),
        message: get("message"),
        botField: get("botField"),
        turnstileToken: token,
      });
      form.reset();
      setStatus({ kind: "sent" });
      track("contact_form_submit", { interest: get("interest") });
    } catch (err) {
      setStatus({ kind: "error", message: (err as Error).message });
    } finally {
      turnstile.current?.reset();
    }
  }

  if (status.kind === "sent") {
    return (
      <div className="form-done mt-16" role="status" ref={revealDone}>
        <h4>Thanks, your message is on its way</h4>
        <p className="muted mb-0">We&apos;ll get back to you soon. If it&apos;s urgent, call or WhatsApp us.</p>
        <button className="btn btn-secondary btn-sm mt-16" type="button" onClick={() => setStatus({ kind: "idle" })}>Send another</button>
      </div>
    );
  }

  return (
    <form className="form mt-16" id="contact-form" onSubmit={onSubmit}>
      <div className="pair">
        <label>Name<input name="name" type="text" autoComplete="name" maxLength={120} required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
      </div>
      <div className="pair">
        <label>Phone <span className="hint">Optional</span><input name="phone" type="tel" autoComplete="tel" maxLength={40} /></label>
        <label>Company <span className="hint">Optional</span><input name="company" type="text" autoComplete="organization" maxLength={120} /></label>
      </div>
      <label>Interested in
        <select name="interest">
          <option>Consulting</option>
          <option>Business Reporting</option>
          <option>Marketing Plan Workshop</option>
          <option>GDI Platform (Beacon, Luna, Stellar)</option>
          <option>BeamX Foundation</option>
          <option>Something else</option>
        </select>
      </label>
      <label>Where you are and where you want to be<textarea name="message" required maxLength={5000}></textarea></label>
      {/* Honeypot: hidden from people, filled in by bots. */}
      <label className="honeypot" aria-hidden="true">Leave this empty<input name="botField" type="text" tabIndex={-1} autoComplete="off" /></label>
      <Turnstile ref={turnstile} onVerify={setToken} />
      {status.kind === "error" && <p className="form-status is-error" role="alert">{status.message}</p>}
      <div className="actions">
        <button className="btn btn-primary" type="submit" disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Sending…" : "Send message"}
        </button>
        <span className="hint">See how we handle your details in our <Link className="link" href="/privacy-policy">privacy policy</Link>.</span>
      </div>
    </form>
  );
}
