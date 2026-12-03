"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ICONS, type IconName } from "@/lib/icons";

type Item = { word: string; icon: IconName };

/**
 * A rebus slot in a headline: the glyph and the word beside it cycle together
 * ("your [chart] numbers" → "your [chat] leads" → …). All words share one grid
 * cell. The slot takes the active word's width at once, and the rest of the
 * line glides to its new centre with a transform, so nothing reflows per frame.
 * Screen readers get the first word only; the cycle is visual.
 */
export function RotatingWord({ items, interval = 2400 }: { items: Item[]; interval?: number }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLSpanElement>(null);
  const glide = useRef<Animation>(undefined);
  const words = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const el = words.current?.children[i] as HTMLElement | undefined;
      if (el) words.current!.style.width = `${el.offsetWidth}px`;
    };
    const line = root.current?.parentElement;
    const left = () => root.current?.getBoundingClientRect().left ?? 0;
    const sized = !!words.current?.style.width; // the first measure has nothing to glide from
    const before = left();
    glide.current?.cancel();
    measure();
    const dx = before - left();
    if (line && sized && Math.abs(dx) > 0.5 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      glide.current = line.animate([{ transform: `translateX(${dx}px)` }, { transform: "none" }], {
        duration: 420,
        easing: "cubic-bezier(0.23, 1, 0.32, 1)",
      });
    }
    // The display font may land after first paint and change word widths.
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [i]);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % items.length), interval);
    return () => window.clearInterval(t);
  }, [paused, items.length, interval]);

  return (
    <span
      className="rotor"
      ref={root}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onClick={() => setI((n) => (n + 1) % items.length)}
    >
      <span className="sr-only">{items[0].word}</span>
      <span className="glyph rotor-glyph" aria-hidden="true">
        {items.map((it, n) => (
          <svg
            key={it.word}
            className={n === i ? "on" : undefined}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            dangerouslySetInnerHTML={{ __html: ICONS[it.icon] }}
          />
        ))}
      </span>
      <span className="rotor-words" aria-hidden="true" ref={words}>
        {items.map((it, n) => (
          <span key={it.word} className={n === i ? "on" : undefined}>{it.word}</span>
        ))}
      </span>
    </span>
  );
}
