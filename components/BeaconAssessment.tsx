"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { track } from "@/components/Analytics";
import { Icon } from "@/components/Icon";
import { Markdown } from "@/components/Markdown";
import { isEmail } from "@/lib/api";
import {
  ALL_FIELDS, BACKEND, CATEGORIES, PROFILE_QUESTIONS, STEPS, WAKE,
  type BeaconResult, type Question, type Variant,
} from "@/lib/beacon";
import { SITE } from "@/lib/site";

type Answers = Record<string, string>;
const TOTAL_STEPS = STEPS.length + 1; // "about you" comes first
const storageKey = (v: Variant) => `beacon_${v}_answers`;

/** One question as a set of choice cards (radio buttons underneath). */
function Choices({ q, value, onPick, error, cols }: { q: Question; value: string; onPick: (v: string) => void; error?: boolean; cols?: number }) {
  return (
    <fieldset className={`choice-group${error ? " has-error" : ""}`}>
      <legend>{q.label}</legend>
      {q.help && <p className="hint">{q.help}</p>}
      <div className="choices" style={cols ? ({ "--cols": cols } as CSSProperties) : undefined}>
        {q.options.map((opt) => (
          <label key={opt} className={`choice${value === opt ? " is-on" : ""}`}>
            <input type="radio" name={q.name} value={opt} checked={value === opt} onChange={() => onPick(opt)} />
            <span>{opt}</span>
          </label>
        ))}
      </div>
      {error && <p className="field-error">Choose one answer.</p>}
    </fieldset>
  );
}

const humanFlag = (f: string) => f.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());

export function BeaconAssessment({ variant }: { variant: Variant }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [missing, setMissing] = useState<string[]>([]);
  const [consent, setConsent] = useState(false);
  const [phase, setPhase] = useState<"form" | "working" | "result">("form");
  const [error, setError] = useState("");
  const [result, setResult] = useState<BeaconResult | null>(null);
  const [advisory, setAdvisory] = useState("");
  const [streaming, setStreaming] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);

  // Warm the scoring backend (it sleeps when idle) and restore answers from this tab.
  useEffect(() => {
    fetch(WAKE[variant]).catch(() => {});
    try {
      const saved = sessionStorage.getItem(storageKey(variant));
      if (saved) setAnswers(JSON.parse(saved));
    } catch { /* ignore */ }
  }, [variant]);

  const set = (name: string, value: string) => {
    if (!started.current) { started.current = true; track("beacon_started", { variant }); }
    setAnswers((a) => {
      const next = { ...a, [name]: value };
      try { sessionStorage.setItem(storageKey(variant), JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
    setMissing((m) => m.filter((x) => x !== name));
  };

  const fieldsFor = (s: number) =>
    s === 0 ? ["fullName", "email", "businessName", ...PROFILE_QUESTIONS.map((q) => q.name)] : STEPS[s - 1].questions.map((q) => q.name);

  const goTo = (s: number) => {
    setStep(s);
    setError("");
    requestAnimationFrame(() => {
      top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      heading.current?.focus({ preventScroll: true });
    });
  };

  const validate = (s: number) => {
    const gaps = fieldsFor(s).filter((f) => !answers[f]?.trim());
    if (s === 0 && answers.email && !isEmail(answers.email)) gaps.push("email");
    setMissing(gaps);
    if (gaps.length) setError(gaps.includes("email") && answers.email ? "Please check your email address." : "Please answer every question on this step.");
    return gaps.length === 0;
  };

  const next = (e: FormEvent) => {
    e.preventDefault();
    if (!validate(step)) return;
    if (step < TOTAL_STEPS - 1) return goTo(step + 1);
    if (!consent) return setError("Please tick the box so we can email your report.");
    void submit();
  };

  const payload = () => Object.fromEntries(ALL_FIELDS.map((f) => [f, (answers[f] ?? "").trim()]));

  async function submit() {
    setPhase("working");
    setError("");
    setResult(null);
    setAdvisory("");
    try {
      if (variant === "free") {
        const res = await fetch(`${BACKEND.free}/generate-report`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload()),
          signal: AbortSignal.timeout(90000),
        });
        if (!res.ok) throw new Error(`The assessment service returned an error (${res.status}).`);
        const data = (await res.json()) as BeaconResult;
        setResult(data);
        setAdvisory(data.advisory ?? "");
        setPhase("result");
      } else {
        await streamPro();
      }
      track("beacon_completed", { variant });
      try { sessionStorage.removeItem(storageKey(variant)); } catch { /* ignore */ }
      requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    } catch (err) {
      const e = err as Error;
      const cold = e.name === "TimeoutError" || e.name === "AbortError" || e.message === "Failed to fetch" || e instanceof TypeError;
      setError(cold
        ? "The assessment service is waking up (it sleeps when nobody's using it). Give it 30 seconds and press the button again. Your answers are saved."
        : e.message || "Something went wrong. Please try again.");
      setPhase("form");
      setStreaming(false);
    }
  }

  // Beacon Pro streams its result as server-sent events: one "score" event,
  // then the advisory token by token, then "done".
  async function streamPro() {
    const res = await fetch(`${BACKEND.pro}/generate-report-stream`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload()),
    });
    if (!res.ok || !res.body) throw new Error(`The assessment service returned an error (${res.status}).`);
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let text = "";
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";
      for (const line of lines) {
        if (!line.startsWith("data: ")) continue;
        const raw = line.slice(6).trim();
        if (!raw) continue;
        let ev: { type: string; data: unknown };
        try { ev = JSON.parse(raw); } catch { continue; }
        if (ev.type === "score") {
          setResult({ ...(ev.data as BeaconResult), advisory: "" });
          setStreaming(true);
          setPhase("result");
        } else if (ev.type === "token") {
          text += String(ev.data);
          setAdvisory(text);
        } else if (ev.type === "done") {
          setStreaming(false);
        } else if (ev.type === "error") {
          throw new Error(String(ev.data));
        }
      }
    }
    setStreaming(false);
    setResult((r) => (r ? { ...r, advisory: text } : r));
  }

  const restart = () => {
    setAnswers({});
    setResult(null);
    setAdvisory("");
    setConsent(false);
    setPhase("form");
    goTo(0);
  };

  if (phase === "result" && result) {
    return (
      <div ref={top} className="beacon">
        <BeaconReport variant={variant} result={{ ...result, advisory }} streaming={streaming} form={payload()} onRestart={restart} />
      </div>
    );
  }

  const isProfile = step === 0;
  const current = isProfile ? null : STEPS[step - 1];
  const textField = (name: string, label: string, type = "text", auto?: string) => (
    <label className={missing.includes(name) ? "has-error" : undefined}>
      {label}
      <input name={name} type={type} autoComplete={auto} value={answers[name] ?? ""} maxLength={160} onChange={(e) => set(name, e.target.value)} />
    </label>
  );

  return (
    <div ref={top} className="beacon">
      <div className="beacon-progress" aria-hidden="true">
        <span className="meta">Step {step + 1} of {TOTAL_STEPS}</span>
        <span className="bar"><i style={{ width: `${((step + 1) / TOTAL_STEPS) * 100}%` }} /></span>
      </div>

      <form className="form card beacon-step" onSubmit={next} noValidate>
        <h2 ref={heading} tabIndex={-1}>
          <span className="sr-only">Step {step + 1} of {TOTAL_STEPS}: </span>
          {isProfile ? "About you and the business" : current!.title}
        </h2>
        <p className="muted">{isProfile ? "We email your report to this address, so check it carefully." : current!.intro}</p>

        {isProfile ? (
          <>
            <div className="pair">
              {textField("fullName", "Full name", "text", "name")}
              {textField("email", "Email", "email", "email")}
            </div>
            {textField("businessName", "Business name", "text", "organization")}
            <Choices q={PROFILE_QUESTIONS[0]} value={answers.industry ?? ""} onPick={(v) => set("industry", v)} error={missing.includes("industry")} cols={3} />
            <Choices q={PROFILE_QUESTIONS[1]} value={answers.yearsInBusiness ?? ""} onPick={(v) => set("yearsInBusiness", v)} error={missing.includes("yearsInBusiness")} cols={5} />
          </>
        ) : (
          current!.questions.map((q) => (
            <Choices key={q.name} q={q} value={answers[q.name] ?? ""} onPick={(v) => set(q.name, v)} error={missing.includes(q.name)} cols={q.options.length > 6 ? 3 : undefined} />
          ))
        )}

        {step === TOTAL_STEPS - 1 && (
          <label className="check">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
            <span>Email my results and PDF report to {answers.email || "the address I gave"}. See our <Link className="link" href="/privacy-policy">privacy policy</Link>.</span>
          </label>
        )}

        {error && <p className="form-status is-error" role="alert">{error}</p>}

        <div className="actions beacon-nav">
          {step > 0 && <button type="button" className="btn btn-secondary" onClick={() => goTo(step - 1)} disabled={phase === "working"}>Back</button>}
          <button type="submit" className="btn btn-primary" disabled={phase === "working"}>
            {phase === "working"
              ? variant === "pro" ? "Scoring your business…" : "Writing your report…"
              : step < TOTAL_STEPS - 1 ? "Next" : variant === "pro" ? "Get my Beacon Pro report" : "Get my Beacon report"}
          </button>
        </div>
        {phase === "working" && (
          <p className="hint mb-0" role="status">This usually takes 20 to 60 seconds. Please keep this page open.</p>
        )}
      </form>
    </div>
  );
}

/** The finished report, in the site's paper "report" style, with its actions. */
function BeaconReport({ variant, result, streaming, form, onRestart }: {
  variant: Variant; result: BeaconResult; streaming: boolean; form: Answers; onRestart: () => void;
}) {
  const [pdfBusy, setPdfBusy] = useState(false);
  const [emailOpen, setEmailOpen] = useState(false);
  const [emailTo, setEmailTo] = useState(form.email ?? "");
  const [emailState, setEmailState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [note, setNote] = useState("");
  const ready = !streaming;
  const scores = CATEGORIES.map((c) => ({ ...c, ...result.breakdown[c.key] }));
  const lowest = Math.min(...scores.map((s) => s.percentage));

  async function downloadPdf() {
    setPdfBusy(true);
    setNote("");
    try {
      const res = await fetch(`${BACKEND[variant]}/download-pdf`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ result, formData: form }),
        signal: AbortSignal.timeout(60000),
      });
      if (!res.ok) throw new Error();
      const url = URL.createObjectURL(await res.blob());
      const a = document.createElement("a");
      a.href = url;
      a.download = `${variant === "pro" ? "Beacon_Pro" : "Beacon"}_${(form.businessName || "Report").replace(/\s+/g, "_")}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      track("beacon_pdf_download", { variant });
    } catch {
      setNote("The PDF couldn't be generated just now. Try again, or email it to yourself instead.");
    } finally {
      setPdfBusy(false);
    }
  }

  async function sendEmail(e: FormEvent) {
    e.preventDefault();
    if (!isEmail(emailTo)) return setNote("Please enter a valid email address.");
    setEmailState("sending");
    setNote("");
    try {
      const res = await fetch(`${BACKEND[variant]}/email-results`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Send the finished result so the backend doesn't run the model again.
        body: JSON.stringify({ email: emailTo, result, formData: form }),
        signal: AbortSignal.timeout(90000),
      });
      if (!res.ok) throw new Error();
      setEmailState("sent");
    } catch (err) {
      // A timeout usually means the PDF took long to build but the email went out.
      if ((err as Error).name === "TimeoutError") setEmailState("sent");
      else { setEmailState("error"); setNote("We couldn't send the email. Please try again."); }
    }
  }

  const share = () => {
    const url = `${SITE.SITE_URL}${variant === "pro" ? "/platform/beacon/pro" : "/platform/beacon"}`;
    const text = `I just checked my business with ${variant === "pro" ? "Beacon Pro" : "Beacon"} by BeamX Solutions.`;
    window.open(`https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, "_blank", "noopener,width=600,height=420");
  };

  return (
    <>
      <div className="report beacon-report" aria-live="polite">
        <div className="report-head">
          <h3>{variant === "pro" ? "Beacon Pro report" : "Beacon report"}</h3>
          <span className="meta">{result.context.businessName}</span>
        </div>

        <ul className="report-profile">
          <li><Icon name="building" /><span>Industry<strong>{result.context.industry}</strong></span></li>
          <li><Icon name="calendar" /><span>In business<strong>{result.context.yearsInBusiness}</strong></span></li>
          <li><Icon name="target" /><span>Main challenge<strong>{result.context.primaryPainPoint}</strong></span></li>
        </ul>

        <div className="report-scores is-in">
          <div className="report-total">
            <div className="ring">
              <svg viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="52" />
                <circle className="ring-fill" cx="60" cy="60" r="52" pathLength={100} strokeDasharray={`${result.total_score} 100`} />
              </svg>
              <span><strong className={String(result.total_score).length > 3 ? "long" : undefined}>{result.total_score}</strong><small>/100</small></span>
            </div>
            <p>Business maturity<strong>{result.readiness_level}</strong></p>
          </div>
          <ul className="report-breakdown">
            {scores.map((s, i) => (
              <li key={s.key} className={`score${s.percentage === lowest ? " low" : ""}`}>
                <span>{s.label} <span className="grade">{s.grade}</span></span>
                <span className="figure">{s.score}/{s.max}</span>
                <div className="bar"><i style={{ width: `${s.percentage}%`, "--i": i } as CSSProperties} /></div>
                {s.insights && s.insights.length > 0 && (
                  <ul className="insights">{s.insights.map((t) => <li key={t}>{t}</li>)}</ul>
                )}
              </li>
            ))}
          </ul>
        </div>

        {(result.flags.critical.length > 0 || result.flags.opportunities.length > 0) && (
          <div className="flags">
            {result.flags.critical.length > 0 && (
              <div>
                <h4>Fix first</h4>
                <ul className="flag-list">{result.flags.critical.map((f) => <li key={f} className="hot">{humanFlag(f)}</li>)}</ul>
              </div>
            )}
            {result.flags.opportunities.length > 0 && (
              <div>
                <h4>Opportunities</h4>
                <ul className="flag-list">{result.flags.opportunities.map((f) => <li key={f}>{humanFlag(f)}</li>)}</ul>
              </div>
            )}
          </div>
        )}

        <div className="advisory">
          <h4>{variant === "pro" ? "Your advisory, written for your business" : "Your advisory"}</h4>
          {result.advisory ? <Markdown text={result.advisory} /> : <p className="muted">Writing your advisory…</p>}
          {streaming && <span className="cursor" aria-hidden="true" />}
        </div>
      </div>

      <div className="beacon-actions">
        {result.email_sent && <p className="form-status">We&apos;ve also emailed this report to {form.email}.</p>}
        <div className="actions">
          <button type="button" className="btn btn-primary" onClick={downloadPdf} disabled={!ready || pdfBusy}>{pdfBusy ? "Building your PDF…" : "Download PDF"}</button>
          <button type="button" className="btn btn-secondary" onClick={() => { setEmailOpen((o) => !o); setEmailState("idle"); }} disabled={!ready}>Email it to me</button>
          <button type="button" className="btn btn-secondary" onClick={share}>Share on X</button>
        </div>
        {emailOpen && (
          emailState === "sent" ? (
            <p className="form-status" role="status">Sent. Your PDF report is on its way to {emailTo}.</p>
          ) : (
            <form className="form beacon-email" onSubmit={sendEmail}>
              <label>Send the PDF to<input type="email" value={emailTo} onChange={(e) => setEmailTo(e.target.value)} autoComplete="email" required /></label>
              <button className="btn btn-primary" type="submit" disabled={emailState === "sending"}>{emailState === "sending" ? "Sending… (up to a minute)" : "Send report"}</button>
            </form>
          )
        )}
        {note && <p className="form-status is-error" role="alert">{note}</p>}
      </div>

      <div className="card beacon-next">
        <div>
          <h3>Want help acting on this?</h3>
          <p className="muted mb-0">Book a free 30-minute call. We&apos;ll go through your report with you and tell you honestly where we&apos;d start.</p>
        </div>
        <div className="actions">
          <a className="btn btn-primary" href={SITE.CALENDLY} target="_blank" rel="noopener">Book a free call</a>
          {variant === "free"
            ? <Link className="btn btn-secondary" href="/platform/beacon/pro">Try Beacon Pro</Link>
            : <button type="button" className="btn btn-secondary" onClick={onRestart}>Start again</button>}
        </div>
      </div>
      {variant === "free" && <p className="hint mt-16"><button type="button" className="text-btn" onClick={onRestart}>Start a new assessment</button> · <Link className="link" href="/platform/beacon#choose">What&apos;s in Beacon Pro?</Link></p>}
    </>
  );
}
