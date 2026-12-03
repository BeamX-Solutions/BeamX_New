import type { CSSProperties } from "react";
import { Icon } from "@/components/Icon";
import type { IconName } from "@/lib/icons";

// The hero's report: BeamX's real Business Assessment Report, condensed to one
// sheet. Figures come from an actual assessment; the client's name and email
// are deliberately left out. Each step is tagged with the BeamX team that takes it on.
const PROFILE: { icon: IconName; label: string; value: string }[] = [
  { icon: "building", label: "Industry", value: "Hospitality" },
  { icon: "users", label: "Team size", value: "5–10" },
  { icon: "coins", label: "Annual revenue", value: "$50K–$250K" },
  { icon: "target", label: "Main pain point", value: "Don't know what to optimize" },
];

const TOTAL = 61;
const MAX = 25;
const SCORES = [
  { label: "Financial health", score: 15 },
  { label: "Growth readiness", score: 14 },
  { label: "Digital maturity", score: 14 },
  { label: "Operational efficiency", score: 18 },
];
const LOWEST = Math.min(...SCORES.map((s) => s.score));

const STEPS = [
  { title: "Run a targeted financial review", why: "Renegotiate supplier contracts and cut overheads", team: "Data team" },
  { title: "Bring in a CRM built for hospitality", why: "Better guest service, and data to decide with", team: "Development team" },
  { title: "Keep improving day-to-day operations", why: "Automate inventory and bookings, train the team", team: "Strategy team" },
];

export function AssessmentReport() {
  return (
    <div
      className="report"
      role="img"
      aria-label={`Sample BeamX business review for a hospitality business. Overall score ${TOTAL} out of 100, maturity level developing. ${SCORES.map((s) => `${s.label} ${s.score} out of ${MAX}`).join(", ")}. Followed by three next steps, each with the BeamX team that takes it on.`}
    >
      <div className="report-sheet" aria-hidden="true">
        <div className="report-head">
          <h3>Business review</h3>
          <span className="meta">Sample</span>
        </div>

        <ul className="report-profile">
          {PROFILE.map((p) => (
            <li key={p.label}>
              <Icon name={p.icon} />
              <span>{p.label}<strong>{p.value}</strong></span>
            </li>
          ))}
        </ul>

        <div className="report-scores">
          <div className="report-total">
            <div className="ring">
              <svg viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="52" />
                <circle className="ring-fill" cx="60" cy="60" r="52" pathLength={100} strokeDasharray={`${TOTAL} 100`} />
              </svg>
              <span><strong data-count={TOTAL}>{TOTAL}</strong><small>/100</small></span>
            </div>
            <p>Business maturity<strong>Developing</strong></p>
          </div>
          <ul className="report-breakdown">
            {SCORES.map((s, i) => (
              <li key={s.label} className={`score${s.score === LOWEST ? " low" : ""}`}>
                <span>{s.label}</span>
                <span className="figure">{s.score}/{MAX}</span>
                <div className="bar"><i style={{ width: `${(s.score / MAX) * 100}%`, "--i": i } as CSSProperties} /></div>
              </li>
            ))}
          </ul>
        </div>

        <div className="report-actions">
          <h4>Next steps, and who takes them on</h4>
          <ol className="report-list">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <span className={`rank${i === 0 ? " top" : ""}`}>{String(i + 1).padStart(2, "0")}</span>
                <span>{s.title}<small>{s.why}</small></span>
                <span className="impact">{s.team}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
