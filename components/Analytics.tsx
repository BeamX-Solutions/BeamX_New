"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

/** Push an event to Google Tag Manager's dataLayer. Safe when GTM is absent. */
export function track(event: string, data: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...data });
}

// Which outbound links count as which conversion. Matched against the href.
const CLICKS: [RegExp, string][] = [
  [/calendly\.com/, "book_call_click"],
  [/^\/platform\/beacon(\/|$)/, "tool_launch"],
  [/luna\.beamxsolutions\.com/, "tool_launch"],
  [/stellar\.beamxsolutions\.com/, "tool_launch"],
  [/paystack\.(shop|com)/, "checkout_click"],
  [/^mailto:/, "email_click"],
  [/^tel:|wa\.me/, "phone_click"],
];

/**
 * Mounted once in the layout. Sends a `pageview` on every client-side route
 * change (the old site's GTM container listens for it) and a named event for
 * the clicks that matter: booking a call, launching a tool, checking out.
 */
export function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    track("pageview", { page: { path: pathname + window.location.search, title: document.title } });
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href");
      if (!a || !href) return;
      for (const [re, event] of CLICKS) {
        if (re.test(href)) {
          track(event, { link_url: href, link_text: a.textContent?.trim().slice(0, 80), page_path: window.location.pathname });
          return;
        }
      }
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
