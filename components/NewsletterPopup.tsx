"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { track } from "@/components/Analytics";
import { Glyph } from "@/components/Glyph";
import { Turnstile, type TurnstileHandle } from "@/components/Turnstile";
import { isEmail, postJson } from "@/lib/api";
import { initOneSignal, requestPushWithEmail } from "@/lib/onesignal";

const STORAGE_KEY = "bx_optin"; // "subscribed", or the time it was last dismissed
const SHOW_AFTER_MS = 4000;
const DISMISS_DAYS = 14;
// Pages where a popup would interrupt a form someone is filling in.
const QUIET_PATHS = ["/contact", "/whitepaper", "/platform/beacon/assessment", "/platform/beacon/pro", "/platform/loan-approval-model"];

const readState = () => { try { return localStorage.getItem(STORAGE_KEY); } catch { return null; } };
const writeState = (v: string) => { try { localStorage.setItem(STORAGE_KEY, v); } catch { /* private mode */ } };
const shouldPrompt = () => {
  const s = readState();
  if (!s) return true;
  if (s === "subscribed") return false;
  return Date.now() - Number(s) > DISMISS_DAYS * 864e5;
};

/**
 * Site-wide newsletter opt-in: email updates through Resend (double opt-in)
 * plus browser push through OneSignal. Opens after a few seconds, or when the
 * pointer leaves for the tab bar; once closed it stays away for 14 days.
 * Also shows the "you're subscribed" notice when the confirmation link
 * brings someone back with ?confirmed=true.
 */
export function NewsletterPopup() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const turnstile = useRef<TurnstileHandle>(null);
  const [mounted, setMounted] = useState(false);
  const [token, setToken] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState<string | null>(null);

  // Back from the confirmation email.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("confirmed") !== "true") return;
    writeState("subscribed");
    setConfirmed(params.get("name") || "");
    window.history.replaceState(null, "", window.location.pathname);
    const t = window.setTimeout(() => setConfirmed(null), 9000);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (QUIET_PATHS.some((p) => pathname.startsWith(p)) || !shouldPrompt()) return;
    let shown = false;
    const show = () => {
      if (shown || !shouldPrompt() || document.querySelector("dialog[open]")) return;
      shown = true;
      cleanup();
      initOneSignal();
      setMounted(true);
    };
    const onMouseOut = (e: MouseEvent) => { if (!e.relatedTarget && e.clientY <= 0) show(); };
    const timer = window.setTimeout(show, SHOW_AFTER_MS);
    document.addEventListener("mouseout", onMouseOut);
    const cleanup = () => {
      window.clearTimeout(timer);
      document.removeEventListener("mouseout", onMouseOut);
    };
    return cleanup;
  }, [pathname]);

  useEffect(() => {
    if (mounted && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [mounted]);

  const close = () => {
    if (state !== "done") writeState(String(Date.now()));
    dialog.current?.close();
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const name = String(d.get("name") ?? "").trim();
    const email = String(d.get("email") ?? "").trim();
    setError("");
    if (!name) return setError("Please enter your name.");
    if (!isEmail(email)) return setError("Please enter a valid email address.");
    if (!token) return setError("One moment: the spam check is still running. Try again in a few seconds.");

    const [firstName, ...rest] = name.split(/\s+/);
    requestPushWithEmail(email, firstName); // must run inside the submit gesture
    setState("sending");
    try {
      await postJson("subscribe", { firstName, lastName: rest.join(" "), email, turnstileToken: token });
      writeState("subscribed");
      setState("done");
      track("newsletter_signup", { location: "popup" });
    } catch (err) {
      setError((err as Error).message);
      setState("idle");
    } finally {
      turnstile.current?.reset();
    }
  }

  return (
    <>
      {confirmed !== null && (
        <div className="toast" role="status">
          <strong>You&apos;re subscribed{confirmed ? `, ${confirmed}` : ""}.</strong>
          <span>Thanks for confirming. Our next update will land in your inbox.</span>
          <button type="button" className="toast-close" aria-label="Close" onClick={() => setConfirmed(null)}>×</button>
        </div>
      )}

      {mounted && (
        <dialog
          ref={dialog}
          className="popup"
          aria-labelledby="newsletter-title"
          onCancel={(e) => { e.preventDefault(); close(); }}
          onClick={(e) => { if (e.target === dialog.current) close(); }}
        >
          <div className="popup-card">
            <button type="button" className="popup-close" aria-label="Close" onClick={close}>×</button>
            {state === "done" ? (
              <div role="status">
                <span className="kicker">Almost done</span>
                <h2 id="newsletter-title">Check your inbox</h2>
                <p className="muted">Click the link in the email we just sent to confirm your subscription.</p>
                <button type="button" className="btn btn-secondary mt-16" onClick={close}>Close</button>
              </div>
            ) : (
              <>
                <span className="kicker">BeamX updates</span>
                <h2 id="newsletter-title">Small, well-made <Glyph name="target" tilt={-6} word="decisions," /> in your inbox</h2>
                <p className="muted">Practical notes on operations, marketing, data and AI, and early access to new GDI tools. By email, and browser notifications if you allow them.</p>
                <form className="form" onSubmit={onSubmit}>
                  <label>Name<input name="name" type="text" autoComplete="name" maxLength={100} required autoFocus /></label>
                  <label>Email<input name="email" type="email" autoComplete="email" required /></label>
                  <Turnstile ref={turnstile} onVerify={setToken} invisible />
                  {error && <p className="form-status is-error" role="alert">{error}</p>}
                  <button className="btn btn-primary" type="submit" disabled={state === "sending"}>
                    {state === "sending" ? "Signing you up…" : "Get updates"}
                  </button>
                  <p className="hint mb-0">Unsubscribe any time. We&apos;ll also ask to send browser notifications.</p>
                </form>
                <button type="button" className="popup-skip" onClick={close}>No thanks</button>
              </>
            )}
          </div>
        </dialog>
      )}
    </>
  );
}
