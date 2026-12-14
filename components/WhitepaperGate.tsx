"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { track } from "@/components/Analytics";
import { Turnstile, type TurnstileHandle } from "@/components/Turnstile";
import { isEmail, postJson } from "@/lib/api";

// Bring the confirmation into view: it replaces a much taller form.
const revealDone = (el: HTMLDivElement | null) => {
  el?.scrollIntoView({ behavior: "smooth", block: "center" });
};

export const PDF_PATH = "/downloads/BeamX_White_Paper_February_2026.pdf";

/** Name and email in, white paper out: on screen straight away, and by email. */
export function WhitepaperGate() {
  const turnstile = useRef<TurnstileHandle>(null);
  const [token, setToken] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    setError("");
    if (!get("firstName")) return setError("Please enter your first name.");
    if (!isEmail(get("email"))) return setError("Please enter a valid email address.");
    if (!token) return setError("One moment: the spam check is still running. Try again in a few seconds.");

    setState("sending");
    try {
      await postJson("whitepaper-gate", {
        firstName: get("firstName"),
        lastName: get("lastName"),
        email: get("email"),
        company: get("company"),
        turnstileToken: token,
      });
      setEmail(get("email"));
      setState("done");
      track("whitepaper_download", {});
    } catch (err) {
      setError((err as Error).message);
      setState("idle");
    } finally {
      turnstile.current?.reset();
    }
  }

  if (state === "done") {
    return (
      <div className="form-done" role="status" ref={revealDone}>
        <h3>Your copy is ready</h3>
        <p className="muted">We&apos;ve also emailed a download link to {email}.</p>
        <a className="btn btn-primary" href={PDF_PATH} target="_blank" rel="noopener" download>Download the PDF</a>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="pair">
        <label>First name<input name="firstName" type="text" autoComplete="given-name" maxLength={100} required /></label>
        <label>Last name <span className="hint">Optional</span><input name="lastName" type="text" autoComplete="family-name" maxLength={100} /></label>
      </div>
      <label>Work email<input name="email" type="email" autoComplete="email" required /></label>
      <label>Company <span className="hint">Optional</span><input name="company" type="text" autoComplete="organization" maxLength={120} /></label>
      <Turnstile ref={turnstile} onVerify={setToken} />
      {error && <p className="form-status is-error" role="alert">{error}</p>}
      <button className="btn btn-primary" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Get the white paper"}</button>
      <p className="hint mb-0">We&apos;ll add you to BeamX updates; unsubscribe any time. <Link className="link" href="/privacy-policy">Privacy policy</Link></p>
    </form>
  );
}
