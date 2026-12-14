"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Everything that rises into place as it scrolls into view. Keep in step with
// the "Reveal on scroll" list in globals.css.
const REVEAL = [
  "main section .section-head",
  ".statement",
  ".ledger-row",
  ".method-step",
  ".card",
  ".reason",
  ".stat",
  ".step",
  ".row",
  ".case",
  ".service",
  ".package",
  ".pipe",
  ".founder > *",
  ".faq details",
  ".quote",
  ".cta-inner",
  ".split > :not(:has(.row))", // columns of rows reveal row by row instead
  "[data-reveal]",
].join(",");

// Things that arrive together are staggered, each gap a little shorter than
// the last. A lone item scrolling in never waits.
const STAGGER = [0, 50, 90, 120, 145, 165, 180];

// The report's bars and mark play when they can be seen, not at page load.
const PLAY = ".report-scores, .report-list";

function countUp(el: HTMLElement) {
  const target = Number(el.dataset.count);
  const start = performance.now();
  const dur = 900;
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = String(Math.round(target * eased));
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/** Mounted once in the layout. Re-scans the page after every navigation. */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.remove("motion");
      return;
    }
    root.classList.add("motion");
    (window as unknown as { __motion: boolean }).__motion = true;

    const els = Array.from(document.querySelectorAll<HTMLElement>(REVEAL)).filter(
      (el) => !el.closest(".hero"), // the home hero has its own entrance
    );
    for (const el of els) {
      el.setAttribute("data-reveal", "");
    }

    // Only numbers still below the fold count up; one already on screen would
    // visibly drop to zero first.
    const counts = Array.from(document.querySelectorAll<HTMLElement>("[data-count]")).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    for (const el of counts) el.textContent = "0";

    const io = new IntersectionObserver(
      (entries) => {
        let n = 0;
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          if (el.dataset.count) {
            countUp(el);
            continue;
          }
          if (el.hasAttribute("data-reveal")) {
            el.style.setProperty("--delay", `${STAGGER[Math.min(n++, STAGGER.length - 1)]}ms`);
          }
          el.classList.add("is-in");
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    for (const el of [...els, ...counts, ...document.querySelectorAll<HTMLElement>(PLAY)]) io.observe(el);

    // Some blocks only appear later (a Beacon report, a form's confirmation).
    // The CSS hides every reveal item until it's marked in, so watch for them
    // too, or they would stay invisible.
    const watch = (el: HTMLElement) => {
      if (el.closest(".hero") || el.classList.contains("is-in")) return;
      if (el.matches(REVEAL)) el.setAttribute("data-reveal", "");
      io.observe(el);
    };
    const mo = new MutationObserver((records) => {
      for (const r of records) {
        for (const node of r.addedNodes) {
          if (!(node instanceof HTMLElement)) continue;
          const sel = `${REVEAL},${PLAY}`;
          if (node.matches(sel)) watch(node);
          node.querySelectorAll<HTMLElement>(sel).forEach(watch);
        }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
