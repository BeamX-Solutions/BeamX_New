import Link from "next/link";
import { AssessmentReport } from "@/components/AssessmentReport";
import { Cta } from "@/components/Cta";
import { Glyph } from "@/components/Glyph";
import { Icon } from "@/components/Icon";
import { Rebus } from "@/components/Rebus";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Beacon: free business health check",
  "Answer 20 questions about your business and get a health score for finance, customers, operations and growth, plus a ranked list of what to fix first. Free, in about 7 minutes.",
  "/platform/beacon",
);

export default function BeaconPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="container hero-split">
          <div className="hero-text">
            <span className="kicker">GDI Platform · Beacon</span>
            <h1>Know what to <Glyph name="target" tilt={-6} word="fix first" /> <span className="quiet">in your business</span></h1>
            <p className="lede">Answer 20 questions about how your business runs. Beacon scores five areas, flags the risks and writes you an advisory with the next steps in order.</p>
            <div className="actions">
              <Link className="btn btn-primary" href="/platform/beacon/assessment">Start free assessment</Link>
              <a className="btn btn-secondary" href="#choose">Compare Beacon and Beacon Pro</a>
            </div>
            <p className="hero-note">Free · about 7 minutes · report by email</p>
          </div>
          <Rebus
            label="Twenty questions, plus our method, equals your score and what to fix first"
            pieces={[
              { note: "20 questions", art: <Icon name="compass" /> },
              { note: "our method", tone: "navy", art: <Icon name="layers" /> },
              {
                note: "your next steps, in order",
                tone: "paper",
                art: (
                  <span className="rebus-list">
                    <span><b className="rank top">01</b>Price for margin</span>
                    <span><b className="rank">02</b>Write down the process</span>
                  </span>
                ),
              },
            ]}
          />
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="section-head">
            <h2>Three steps, <Glyph name="bolt" tilt={5} word="minutes" /> <span className="quiet">not weeks</span></h2>
          </div>
          <div className="steps steps-3">
            <div className="step"><span className="rank top">01</span><h4>Answer the questions</h4><p>Cash, customers, operations, your numbers and where the business is heading. Multiple choice, no documents needed.</p></div>
            <div className="step"><span className="rank">02</span><h4>Beacon scores it</h4><p>Your answers are scored against a fixed framework, then AI writes the advisory around your industry and your biggest challenge.</p></div>
            <div className="step"><span className="rank">03</span><h4>Get your report</h4><p>See it on screen straight away, download the PDF, and we email you a copy.</p></div>
          </div>
        </div>
      </section>

      <section className="on-card">
        <div className="container">
          <div className="section-head">
            <h2>What&apos;s in your <Glyph name="chart" tilt={-5} word="report" /></h2>
          </div>
          <div className="steps">
            <div className="step"><h4>Your overall score</h4><p>Out of 100, with your business maturity level.</p></div>
            <div className="step"><h4>Five area scores</h4><p>Financial health, customer strength, operations, knowing your numbers, and growth and resilience.</p></div>
            <div className="step"><h4>Risks and opportunities</h4><p>The answers that need attention now, and the ones you can build on.</p></div>
            <div className="step"><h4>An advisory</h4><p>What to do next, in order, written for your industry and your biggest challenge.</p></div>
          </div>
          <div className="stage-frame beacon-sample" aria-label="A sample report">
            <AssessmentReport />
          </div>
        </div>
      </section>

      <section id="choose">
        <div className="container">
          <div className="section-head">
            <h2>Choose your <Glyph name="compass" tilt={5} word="assessment" /></h2>
            <p>Same questions. Beacon Pro writes a deeper advisory, live, for your exact business.</p>
          </div>
          <div className="packages packages-2">
            <article className="card package">
              <div className="top-line"><span className="meta">Start here</span><span className="meta">Free</span></div>
              <h3>Beacon</h3>
              <p className="for">A health check with scores, risks and an advisory. The quickest way to see where you stand.</p>
              <ul className="checklist">
                <li>Five areas of the business scored</li>
                <li>20 questions, about 7 minutes</li>
                <li>Insights for each area</li>
                <li>Advisory and PDF report, emailed to you</li>
              </ul>
              <Link className="btn btn-primary" href="/platform/beacon/assessment">Start free assessment</Link>
            </article>
            <article className="card package featured">
              <div className="top-line"><span className="meta">Go deeper</span><span className="meta">Advanced</span></div>
              <h3>Beacon Pro</h3>
              <p className="for">The same five-area check, with a longer advisory written live for your business, industry and challenges.</p>
              <ul className="checklist">
                <li>Five areas of the business scored</li>
                <li>25 questions, 10 to 15 minutes</li>
                <li>A personal advisory, written as you watch</li>
                <li>Downloadable PDF report</li>
              </ul>
              <Link className="btn btn-primary" href="/platform/beacon/pro">Start Beacon Pro</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="on-card">
        <div className="container narrow">
          <div className="section-head">
            <h2>Good to know</h2>
          </div>
          <div className="faq">
            <details><summary>Is Beacon really free?</summary><p>Yes. Beacon and Beacon Pro are both free to use. If you want help acting on the results, that&apos;s what our <Link href="/consulting">consulting</Link> is for.</p></details>
            <details><summary>Do I need my accounts to hand?</summary><p>No. Every question is multiple choice, and &ldquo;don&apos;t know&rdquo; is a fair answer: it tells Beacon something too.</p></details>
            <details><summary>Who sees my answers?</summary><p>Your answers are used to produce your report and email it to you. See our <Link href="/privacy-policy">privacy policy</Link> for the details.</p></details>
            <details><summary>Why does it sometimes take a minute to start?</summary><p>The scoring service sleeps when nobody is using it. We wake it up as soon as you open the assessment, so it&apos;s usually ready by the time you finish.</p></details>
            <details><summary>Which should I pick?</summary><p>Start with Beacon if you want a quick read. Pick Beacon Pro if you want a longer, more specific advisory to share with your team or a partner.</p></details>
          </div>
        </div>
      </section>

      <Cta />
    </main>
  );
}
