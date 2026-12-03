import type { ReactNode } from "react";

/**
 * A handwritten margin note with an arrow that draws itself in.
 * `dir` picks which way the arrow points from the note.
 */
export function Scribble({ children, dir = "down", className = "" }: { children: ReactNode; dir?: "down" | "left" | "right"; className?: string }) {
  const paths = {
    down: { d: "M6 4c18 2 34 12 36 34", head: "M34 32l8 7 5-10", vb: "0 0 56 48" },
    left: { d: "M52 10C34 6 14 12 6 30", head: "M3 21l3 10 10-3", vb: "0 0 56 40" },
    right: { d: "M4 10c18-4 38 2 46 20", head: "M40 28l10 3 2-10", vb: "0 0 56 40" },
  }[dir];

  return (
    <span className={`scribble scribble-${dir} ${className}`} data-reveal aria-hidden="true">
      <span className="hand">{children}</span>
      <svg viewBox={paths.vb} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path pathLength={1} d={paths.d} />
        <path pathLength={1} d={paths.head} />
      </svg>
    </span>
  );
}
