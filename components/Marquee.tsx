import { Glyph } from "@/components/Glyph";
import type { IconName } from "@/lib/icons";

// Decisions of the kind BeamX ranks for clients, told as a rebus strip.
const MOVES: { icon: IconName; text: string }[] = [
  { icon: "whatsapp", text: "Answer every WhatsApp lead within the hour" },
  { icon: "box", text: "Count stock every Friday" },
  { icon: "coins", text: "Bank cash daily, not weekly" },
  { icon: "flag", text: "Follow up every quote within 48 hours" },
  { icon: "megaphone", text: "Book December rides in October" },
  { icon: "chart", text: "Five KPIs, one page, one meeting" },
  { icon: "users", text: "Write the SOP before the next hire" },
  { icon: "target", text: "Test the idea before the logo" },
];

export function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {MOVES.map((m, n) => (
        <li key={m.text}>
          <Glyph name={m.icon} tilt={n % 2 ? 4 : -4} />
          <span>{m.text}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <section className="marquee" aria-label="Examples of decisions BeamX helps clients make">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
