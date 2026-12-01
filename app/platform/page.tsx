import Link from "next/link";
import { Cta } from "@/components/Cta";
import { Icon } from "@/components/Icon";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata(
  "GDI Platform",
  "GDI (Guided Decision Intelligence) is BeamX's AI platform. Stellar, Beacon and Luna turn your business context into clear, prioritized decisions. Used by 200+ businesses.",
);

export default function PlatformPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="container">
          <span className="kicker">GDI, Guided Decision Intelligence</span>
          <h1>Ranked decisions from your business context, not just answers</h1>
          <p className="lede">GDI takes your profile, numbers, market and goals, runs them through AI guided by structured business frameworks, and returns decisions you can act on. GDI recommends, you decide.</p>
          <div className="actions">
            <a className="btn btn-primary" href="#tools">Find your tool</a>
            <a className="btn btn-secondary" href={SITE.CALENDLY} target="_blank" rel="noopener">Talk to the team</a>
          </div>
          <p className="hero-note">Beacon and Luna have served more than 200 businesses</p>
        </div>
      </section>

      <section className="section-tight" style={{ paddingTop: "0" }}>
        <div className="container">
          <div className="band">
            <span className="kicker" style={{ color: "var(--d-text-2)" }}>How GDI works</span>
            <h2>Your context in, ranked decisions out</h2>
            <p className="mb-0" style={{ maxWidth: "36rem" }}>The same see, decide, act method our consultants use, built into software.</p>
            <div className="pipeline">
              <div className="pipe"><span className="meta">Input</span><h4>Your context</h4><p>Profile, numbers, market and goals, from a set of guided questions.</p></div>
              <div className="pipe-arrow"><Icon name="arrow" /></div>
              <div className="pipe"><span className="meta">Method</span><h4>Framework-guided AI</h4><p>Large language models follow a set business framework, so results are consistent and explainable.</p></div>
              <div className="pipe-arrow"><Icon name="arrow" /></div>
              <div className="pipe"><span className="meta">Output</span><h4>Your decisions</h4><p>A short list of what to do next, why, and in what order.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="tools">
        <div className="container">
          <div className="section-head">
            <span className="kicker">Three tools, three stages</span>
            <h2>Start where your business is today</h2>
          </div>
          <div className="panel tool-panel">
            <article className="tool">
              <span className="stage">For an idea</span>
              <h3>Stellar</h3>
              <p className="what">Validate a business idea before money is spent</p>
              <ul className="checklist">
                <li>Viability assessment</li>
                <li>Competition view</li>
                <li>Revenue potential</li>
                <li>The questions to answer before launch</li>
              </ul>
              <a className="btn btn-secondary" href={SITE.STELLAR_URL} target="_blank" rel="noopener">Test my idea</a>
            </article>
            <article className="tool">
              <span className="stage">For a running business</span>
              <h3>Beacon</h3>
              <p className="what">Assess business health and know what to fix first</p>
              <ul className="checklist">
                <li>A health score for finance</li>
                <li>A health score for digital maturity</li>
                <li>Health scores for operations and growth</li>
                <li>A ranked list of what to fix first</li>
              </ul>
              <a className="btn btn-primary" href={SITE.BEACON_URL} target="_blank" rel="noopener">Check my business</a>
            </article>
            <article className="tool">
              <span className="stage">For growth</span>
              <h3>Luna</h3>
              <p className="what">An execution-ready marketing plan</p>
              <ul className="checklist">
                <li>Target market and core message</li>
                <li>The channels to focus on</li>
                <li>A content calendar</li>
                <li>Weekly KPIs</li>
              </ul>
              <p className="muted" style={{ fontSize: "14px" }}>Based on the one-page marketing plan method popularized by Allan Dib.</p>
              <a className="btn btn-secondary" href={SITE.LUNA_URL} target="_blank" rel="noopener">Build my plan</a>
            </article>
          </div>
        </div>
      </section>

      <section className="on-card">
        <div className="container split">
          <div>
            <span className="kicker">Why GDI is different</span>
            <h2>Built to be trusted and acted on</h2>
          </div>
          <div className="rows">
            <div className="row"><h4>Decisions, not just answers</h4><p>Outputs are ranked actions with the reasoning shown.</p></div>
            <div className="row"><h4>Frameworks, not guesswork</h4><p>Each tool follows a structured business method, so results are consistent and explainable.</p></div>
            <div className="row"><h4>Built for African markets</h4><p>Local payment platforms, channels and business realities are part of the design.</p></div>
            <div className="row"><h4>Backed by consultants</h4><p>Want help acting on your results? Bring in the BeamX team.</p></div>
          </div>
        </div>
      </section>

      <section>
        <div className="container narrow">
          <div className="section-head">
            <span className="kicker">Questions</span>
            <h2>Good to know</h2>
          </div>
          <div className="faq">
            <details><summary>Does GDI make decisions for me?</summary><p>No. GDI recommends and the leader decides. It does the analysis and shows its reasoning so you can make the call with confidence.</p></details>
            <details><summary>Which tool should I start with?</summary><p>Have an idea you haven't launched? Start with Stellar. Running a business and not sure what to fix first? Start with Beacon. Ready to market better? Start with Luna.</p></details>
            <details><summary>Can someone help me act on the results?</summary><p>Yes. The same consultants who designed GDI can help you carry out the plan, as a project, a retainer or fractional leadership. <Link href="/consulting">See consulting</Link>.</p></details>
            <details><summary>How much does it cost?</summary><p>Book a free call and we'll walk you through access options for Beacon, Luna and Stellar.</p></details>
            {/* TODO: replace with pricing once the subscription model is confirmed. */}
          </div>
        </div>
      </section>

      <Cta />
    </main>
  );
}
