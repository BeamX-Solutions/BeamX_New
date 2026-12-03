import type { ReactNode } from "react";

export type RebusPiece = {
  /** Handwritten caption: what the picture stands for. */
  note: string;
  /** Icons or other drawn content. Leave out when there is a photo. */
  art?: ReactNode;
  photo?: string;
  tone?: "sky" | "paper" | "navy" | "hot";
};

const SIGNS = { "+": "M12 5v14M5 12h14", "=": "M5 9h14M5 15h14" } as const;

/**
 * The picture puzzle beside an inner page's headline: two pieces, then the
 * answer ("your business + a proper review = …"). `label` says the whole sum in
 * words for screen readers. `row` sets the three pieces side by side.
 */
export function Rebus({ label, pieces, signs = ["+", "="], row }: {
  label: string;
  pieces: [RebusPiece, RebusPiece, RebusPiece];
  signs?: [keyof typeof SIGNS, keyof typeof SIGNS];
  row?: boolean;
}) {
  return (
    <div className={`rebus${row ? " rebus-row" : ""}`} role="img" aria-label={label}>
      {pieces.map((p) => (
        <div key={p.note} className={`rebus-piece ${p.photo ? "is-photo" : `is-${p.tone ?? "sky"}`}`} aria-hidden="true">
          {p.photo ? <img src={p.photo} alt="" /> : <span className="rebus-art">{p.art}</span>}
          <span className="hand">{p.note}</span>
        </div>
      ))}
      {signs.map((s, i) => (
        <svg key={i} className="rebus-sign" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <path d={SIGNS[s]} />
        </svg>
      ))}
    </div>
  );
}
