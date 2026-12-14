"use client";

import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";

// Cloudflare Turnstile bot check. The site key is public by design and comes
// from NEXT_PUBLIC_TURNSTILE_SITE_KEY at build time; the matching secret stays
// server-side in TURNSTILE_SECRET_KEY. Without a key set, Cloudflare's
// "always passes" test key keeps local development working.
const TEST_SITE_KEY = "1x00000000000000000000AA";
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || TEST_SITE_KEY;
const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

type TurnstileApi = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  reset: (id?: string) => void;
  remove: (id?: string) => void;
};
type TurnstileWindow = Window & { turnstile?: TurnstileApi };

let scriptPromise: Promise<void> | null = null;
function loadScript(): Promise<void> {
  const w = window as TurnstileWindow;
  if (w.turnstile) return Promise.resolve();
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SCRIPT_SRC;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      scriptPromise = null;
      reject(new Error("Turnstile failed to load"));
    };
    document.head.appendChild(s);
  });
  return scriptPromise;
}

export type TurnstileHandle = { reset: () => void };

/**
 * Renders the check and reports a token through `onVerify` ('' when it lapses).
 * `invisible` keeps it hidden unless Cloudflare needs the visitor to click.
 * Tokens are single-use: call `reset()` after every submit.
 */
export const Turnstile = forwardRef<TurnstileHandle, { onVerify: (token: string) => void; invisible?: boolean }>(
  function Turnstile({ onVerify, invisible = false }, ref) {
    const box = useRef<HTMLDivElement>(null);
    const id = useRef<string | null>(null);
    const cb = useRef(onVerify);
    const [failed, setFailed] = useState(false);

    useEffect(() => { cb.current = onVerify; }, [onVerify]);

    useImperativeHandle(ref, () => ({
      reset: () => {
        const w = window as TurnstileWindow;
        if (w.turnstile && id.current) {
          w.turnstile.reset(id.current);
          cb.current("");
        }
      },
    }), []);

    const render = useCallback(() => {
      const w = window as TurnstileWindow;
      if (!box.current || !w.turnstile || id.current) return;
      id.current = w.turnstile.render(box.current, {
        sitekey: SITE_KEY,
        callback: (t: string) => cb.current(t),
        "expired-callback": () => cb.current(""),
        "error-callback": () => cb.current(""),
        theme: "dark",
        appearance: invisible ? "interaction-only" : "always",
      });
    }, [invisible]);

    useEffect(() => {
      let cancelled = false;
      loadScript().then(() => { if (!cancelled) render(); }).catch(() => { if (!cancelled) setFailed(true); });
      return () => {
        cancelled = true;
        const w = window as TurnstileWindow;
        if (w.turnstile && id.current) w.turnstile.remove(id.current);
        id.current = null;
      };
    }, [render]);

    if (failed) {
      return <p className="form-status is-error">Couldn&apos;t load the spam check. Turn off any ad blocker for this site and refresh.</p>;
    }
    return <div ref={box} className="turnstile" />;
  },
);
