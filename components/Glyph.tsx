import type { CSSProperties } from "react";
import { ICONS, type IconName } from "@/lib/icons";

/**
 * Rebus glyph: a small pictogram tile set inline with a headline's words.
 * Purely decorative (the words around it carry the meaning), so it is hidden
 * from screen readers. `tilt` gives each tile its own resting angle.
 * Pass `word` to glue the tile to the word before it, so a line never
 * starts with an orphaned picture.
 */
export function Glyph({ name, tilt = 0, tone, word }: { name: IconName; tilt?: number; tone?: "sky"; word?: string }) {
  const tile = (
    <span
      className={`glyph${tone ? ` glyph-${tone}` : ""}`}
      style={{ "--tilt": `${tilt}deg` } as CSSProperties}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        dangerouslySetInnerHTML={{ __html: ICONS[name] }}
      />
    </span>
  );
  if (!word) return tile;
  return <><span className="nw">{word}{tile}</span><span className="sr-only"> </span></>;
}
