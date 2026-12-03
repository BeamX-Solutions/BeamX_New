"use client";

import { useEffect, useRef, useState } from "react";

// Review, recommend, build, track. One line per step on the left; the panel on the right
// shows what that step looks like in practice. Steps advance on their own when
// the progress bar fills, so pausing the bar (hover, focus, off screen) pauses
// the steps too. Reduced motion has no bar, so nothing advances by itself.
const STEPS = [
  { title: "Review", line: "How you operate, what comes in and what goes out." },
  { title: "Recommend", line: "A short list of next steps, ranked by impact." },
  { title: "Build", line: "Each step goes to the right team, like development or marketing." },
  { title: "Track", line: "We measure the results, report back and improve." },
] as const;

const DURATION = 6000;

function ReviewVisual() {
  const sources = ["Operations", "Income", "Costs", "Marketing", "Team"];
  return (
    <div className="mv mv-see">
      <ul className="mv-sources">
        {sources.map((s, i) => <li key={s} style={{ "--i": i } as React.CSSProperties}>{s}</li>)}
      </ul>
      <div className="mv-merge" aria-hidden="true" />
      <div className="mv-card">
        <div className="mv-card-head"><strong>Where things stand</strong><span className="meta">This week</span></div>
        <dl className="mv-nums">
          <div><dt>Sales</dt><dd>₦4.2m</dd></div>
          <div><dt>Leads</dt><dd>186</dd></div>
          <div><dt>Followed up</dt><dd className="low">41%</dd></div>
          <div><dt>Stock gap</dt><dd className="low">₦310k</dd></div>
        </dl>
      </div>
    </div>
  );
}

function RecommendVisual() {
  const rows = [
    ["Reply to every lead within the hour", "High impact"],
    ["Reconcile stock and cash every Friday", "High impact"],
    ["Launch a referral offer", "Medium"],
  ];
  return (
    <div className="mv mv-decide">
      <div className="mv-card">
        <div className="mv-card-head"><strong>What to do next</strong><span className="meta">3 of 9</span></div>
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

function BuildVisual() {
  const jobs = [
    ["Development", "Lead form and WhatsApp replies", "Live"],
    ["Strategy", "Friday stock and cash check", "In use"],
    ["Marketing", "Referral campaign", "Building"],
  ];
  return (
    <div className="mv mv-build">
      <div className="mv-card">
        <div className="mv-card-head"><strong>Who's building what</strong><span className="meta">3 teams</span></div>
        <ol className="mv-weeks mv-teams">
          {jobs.map(([team, job, status], i) => (
            <li key={team} style={{ "--i": i } as React.CSSProperties}>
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

function TrackVisual() {
  const weeks = [
    ["Wk 1", "41% of leads followed up", "Start"],
    ["Wk 4", "63% of leads followed up", "Up"],
    ["Wk 5", "Weekend replies were slow, so we fixed them", "Improved"],
    ["Wk 8", "78% of leads followed up", "Up"],
  ];
  return (
    <div className="mv mv-track">
      <div className="mv-card">
        <div className="mv-card-head"><strong>Reply to every lead within the hour</strong><span className="meta">Week 8</span></div>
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

const VISUALS = [ReviewVisual, RecommendVisual, BuildVisual, TrackVisual];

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
