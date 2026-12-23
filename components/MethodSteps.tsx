"use client";

import { useEffect, useRef, useState } from "react";

// See, decide, act, prove: the three Orbit layers, then the scorecard. One line per step on the left; the panel on the right
// shows what that step looks like in practice. Steps advance on their own when
// the progress bar fills, so pausing the bar (hover, focus, off screen) pauses
// the steps too. Reduced motion has no bar, so nothing advances by itself.
const STEPS = [
  { title: "See", line: "Every system in one place, refreshed automatically." },
  { title: "Decide", line: "Models that answer one business question each." },
  { title: "Act", line: "Your team makes the big calls. Agents run the routine ones." },
  { title: "Prove", line: "A before-and-after scorecard, measured at day 90." },
] as const;

const DURATION = 6000;

function SeeVisual() {
  const sources = ["Core banking", "CRM", "Excel", "POS", "Campaigns"];
  return (
    <div className="mv mv-see">
      <ul className="mv-sources">
        {sources.map((s, i) => <li key={s} style={{ "--i": i } as React.CSSProperties}>{s}</li>)}
      </ul>
      <div className="mv-merge" aria-hidden="true" />
      <div className="mv-card">
        <div className="mv-card-head"><strong>One live view</strong><span className="meta">Updated 06:00</span></div>
        <dl className="mv-nums">
          <div><dt>Sales</dt><dd>₦4.2m</dd></div>
          <div><dt>Leads</dt><dd>186</dd></div>
          <div><dt>Repaid on time</dt><dd className="low">87%</dd></div>
          <div><dt>Stock gap</dt><dd className="low">₦310k</dd></div>
        </dl>
      </div>
    </div>
  );
}

function DecideVisual() {
  const rows = [
    ["142 customers likely to churn this quarter", "Churn model"],
    ["38 loans at risk of missed repayment", "Risk score"],
    ["Lagos branch margin down 4 points", "Profitability"],
  ];
  return (
    <div className="mv mv-decide">
      <div className="mv-card">
        <div className="mv-card-head"><strong>What the models flag</strong><span className="meta">3 of 9</span></div>
        <ol className="mv-rank">
          {rows.map(([t, imp], i) => (
            <li key={t} style={{ "--i": i } as React.CSSProperties}>
              <span className={`rank${i === 0 ? " top" : ""}`}>{String(i + 1).padStart(2, "0")}</span>
              <span>{t}</span>
              <span className="mv-tag">{imp}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function ActVisual() {
  const jobs = [
    ["Agent", "Retention offer to 142 at-risk customers", "Sent"],
    ["Agent", "SMS reminders on 38 loans", "Running"],
    ["Leadership", "Branch pricing review", "Booked"],
  ];
  return (
    <div className="mv mv-build">
      <div className="mv-card">
        <div className="mv-card-head"><strong>Who's acting on what</strong><span className="meta">People and agents</span></div>
        <ol className="mv-weeks mv-teams">
          {jobs.map(([team, job, status], i) => (
            <li key={job} style={{ "--i": i } as React.CSSProperties}>
              <span className="meta">{team}</span>
              <span>{job}</span>
              <span className="mv-status">{status}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function ProveVisual() {
  const weeks = [
    ["Time", "Hours on reporting: 22 a week → 3", "Down"],
    ["Speed", "Report turnaround: 5 days → same day", "Down"],
    ["Visibility", "Missed repayment spotted in hours, not weeks", "Improved"],
    ["Cost", "Staff time saved, in naira", "Counted"],
  ];
  return (
    <div className="mv mv-track">
      <div className="mv-card">
        <div className="mv-card-head"><strong>Before and after</strong><span className="meta">Day 90</span></div>
        <ol className="mv-weeks">
          {weeks.map(([w, t, s], i) => (
            <li key={w} style={{ "--i": i } as React.CSSProperties}>
              <span className="meta">{w}</span>
              <span>{t}</span>
              <span className={`mv-status${s === "Improved" ? " hot" : ""}`}>{s}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

const VISUALS = [SeeVisual, DecideVisual, ActVisual, ProveVisual];

export function MethodSteps() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.3 });
    if (rootRef.current) io.observe(rootRef.current);
    return () => io.disconnect();
  }, []);

  const Visual = VISUALS[active];

  return (
    <div
      className={`msteps${paused || !onScreen ? " is-paused" : ""}`}
      ref={rootRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => { if (!rootRef.current?.contains(e.relatedTarget as Node)) setPaused(false); }}
    >
      <div className="msteps-list" role="tablist" aria-label="How BeamX works">
        {STEPS.map((s, i) => (
          <button
            key={s.title}
            type="button"
            role="tab"
            id={`mstep-${i}`}
            aria-selected={active === i}
            aria-controls="mstep-panel"
            className={`mstep${active === i ? " is-active" : ""}`}
            onClick={() => setActive(i)}
          >
            {active === i && (
              <span
                className="mstep-progress"
                style={{ animationDuration: `${DURATION}ms` }}
                onAnimationEnd={() => setActive((i + 1) % STEPS.length)}
                aria-hidden="true"
              />
            )}
            <span className={`rank${i === 0 ? " top" : ""}`}>{String(i + 1).padStart(2, "0")}</span>
            <span className="mstep-title">{s.title}</span>
            <span className="mstep-line">{s.line}</span>
          </button>
        ))}
      </div>
      <div className="msteps-stage" role="tabpanel" id="mstep-panel" aria-labelledby={`mstep-${active}`}>
        <Visual key={active} />
        <p className="meta msteps-note">Illustrative figures</p>
      </div>
    </div>
  );
}
