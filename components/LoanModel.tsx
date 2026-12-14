"use client";

import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import { track } from "@/components/Analytics";

const API = "https://loan-approval-api-11n8.onrender.com/predict";

type Result = { approval_probability: number; prediction: string };

const SELECTS: { name: string; label: string; options: [value: string, label: string][] }[] = [
  { name: "Gender", label: "Gender", options: [["Male", "Male"], ["Female", "Female"]] },
  { name: "Married", label: "Marital status", options: [["Yes", "Married"], ["No", "Single"]] },
  { name: "Education", label: "Education", options: [["Graduate", "Graduate"], ["Not Graduate", "Not a graduate"]] },
  { name: "Self_Employed", label: "Self-employed", options: [["Yes", "Yes"], ["No", "No"]] },
  { name: "Property_Area", label: "Property area", options: [["Urban", "Urban"], ["Semiurban", "Semi-urban"], ["Rural", "Rural"]] },
];

const NUMBERS: { name: string; label: string; hint?: string; min?: number; max?: number; step?: string }[] = [
  { name: "ApplicantIncome", label: "Applicant income", hint: "USD a month", step: "0.01" },
  { name: "CoapplicantIncome", label: "Co-applicant income", hint: "USD a month, 0 if none", step: "0.01" },
  { name: "LoanAmount", label: "Loan amount", hint: "USD", step: "0.01" },
  { name: "Loan_Amount_Term", label: "Loan term", hint: "Months" },
  { name: "Credit_Score", label: "Credit score", hint: "0 to 850", max: 850 },
  { name: "Dependents", label: "Dependents", hint: "Number of people" },
];

/**
 * The sample loan approval model: a form that calls the model on Render and
 * shows the approval probability. The model expects one-hot encoded fields.
 */
export function LoanModel() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => { fetch("/api/wake-loan-backend").catch(() => {}); }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const num = (k: string) => Number(d.get(k));
    const str = (k: string) => String(d.get(k) ?? "");

    for (const n of NUMBERS) {
      const v = num(n.name);
      if (str(n.name) === "" || Number.isNaN(v) || v < 0 || (n.max !== undefined && v > n.max)) {
        return setError(`Please check "${n.label}".`);
      }
    }
    for (const s of SELECTS) if (!str(s.name)) return setError(`Please choose "${s.label}".`);

    const payload = {
      Dependents: Math.round(num("Dependents")),
      ApplicantIncome: num("ApplicantIncome"),
      CoapplicantIncome: num("CoapplicantIncome"),
      LoanAmount: num("LoanAmount"),
      Loan_Amount_Term: num("Loan_Amount_Term"),
      Credit_History: num("Credit_Score") >= 600 ? 1 : 0,
      Gender_Male: str("Gender") === "Male" ? 1 : 0,
      Married_Yes: str("Married") === "Yes" ? 1 : 0,
      Education_Not_Graduate: str("Education") === "Not Graduate" ? 1 : 0,
      Self_Employed_Yes: str("Self_Employed") === "Yes" ? 1 : 0,
      Property_Area_Semiurban: str("Property_Area") === "Semiurban" ? 1 : 0,
      Property_Area_Urban: str("Property_Area") === "Urban" ? 1 : 0,
    };

    setBusy(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(90000),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.detail ? String(data.detail) : `The model returned an error (${res.status}).`);
      setResult(data as Result);
      track("loan_model_prediction");
    } catch (err) {
      const x = err as Error;
      setError(x.name === "TimeoutError" || x instanceof TypeError
        ? "The model is waking up (it sleeps when nobody's using it). Give it 30 seconds and try again."
        : x.message);
    } finally {
      setBusy(false);
    }
  }

  const pct = result ? Math.round(result.approval_probability * 1000) / 10 : 0;
  const approved = result?.prediction?.toUpperCase() === "APPROVED";

  return (
    <div className="split loan">
      <form className="form card" onSubmit={onSubmit} noValidate>
        <h3>The applicant</h3>
        <div className="pair">
          {SELECTS.slice(0, 4).map((s) => (
            <label key={s.name}>{s.label}
              <select name={s.name} defaultValue="" required>
                <option value="" disabled>Choose</option>
                {s.options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </label>
          ))}
        </div>
        <label>{SELECTS[4].label}
          <select name={SELECTS[4].name} defaultValue="" required>
            <option value="" disabled>Choose</option>
            {SELECTS[4].options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
        <h3 className="mt-16">The money</h3>
        <div className="pair">
          {NUMBERS.map((n) => (
            <label key={n.name}>{n.label} {n.hint && <span className="hint">{n.hint}</span>}
              <input name={n.name} type="number" inputMode="decimal" min={0} max={n.max} step={n.step ?? "1"} required />
            </label>
          ))}
        </div>
        {error && <p className="form-status is-error" role="alert">{error}</p>}
        <div className="actions">
          <button className="btn btn-primary" type="submit" disabled={busy}>{busy ? "Asking the model…" : "Predict approval"}</button>
        </div>
      </form>

      <div className="report loan-result" aria-live="polite">
        <div className="report-head">
          <h3>Model decision</h3>
          <span className="meta">Sample model</span>
        </div>
        {result ? (
          <div className="report-scores is-in">
            <div className="report-total">
              <div className="ring">
                <svg viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="52" />
                  <circle className="ring-fill" cx="60" cy="60" r="52" pathLength={100} strokeDasharray={`${pct} 100`} />
                </svg>
                <span><strong>{Math.round(pct)}</strong><small>%</small></span>
              </div>
              <p>Approval probability<strong>{approved ? "Approved" : "Declined"}</strong></p>
            </div>
            <div className="score">
              <span>Probability of approval</span>
              <span className="figure">{pct.toFixed(1)}%</span>
              <div className="bar"><i style={{ width: `${pct}%`, "--i": 0 } as CSSProperties} /></div>
            </div>
          </div>
        ) : (
          <p className="muted loan-empty">Fill in the applicant&apos;s details and the model&apos;s decision appears here, with how confident it is.</p>
        )}
      </div>
    </div>
  );
}
