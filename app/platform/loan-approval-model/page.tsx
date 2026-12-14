import { Cta } from "@/components/Cta";
import { Glyph } from "@/components/Glyph";
import { LoanModel } from "@/components/LoanModel";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Loan Approval Model",
  "Try a sample machine learning model that predicts loan approval from an applicant's details. BeamX builds and deploys models like this for lenders.",
  "/platform/loan-approval-model",
);

export default function LoanModelPage() {
  return (
    <main id="main">
      <section className="page-hero page-hero-short">
        <div className="container">
          <div className="hero-text">
            <span className="kicker">GDI Platform · Sample model</span>
            <h1>A loan <Glyph name="coins" tilt={-6} word="decision" /> <span className="quiet">in seconds</span></h1>
            <p className="lede">This sample model predicts whether a loan will be approved from an applicant&apos;s details. We build and deploy models like it for lenders, tuned on their own data, so reviewers spend their time on the hard cases.</p>
          </div>
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <LoanModel />
          <p className="notice">This is a demonstration model, not a lending decision. Don&apos;t enter real personal data. Credit scores of 600 and above count as a good credit history.</p>
        </div>
      </section>
      <Cta />
    </main>
  );
}
