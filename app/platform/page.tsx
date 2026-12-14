import Link from "next/link";
import { Cta } from "@/components/Cta";
import { Icon } from "@/components/Icon";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";
import { Glyph } from "@/components/Glyph";
import { Rebus } from "@/components/Rebus";

export const metadata = pageMetadata(
  "GDI Platform",
  "GDI is BeamX consulting as software. Stellar, Beacon and Luna show you what to do next, without a full consultation. Used by 200+ businesses. Beacon is free.",
  "/platform",
);

export default function PlatformPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="container hero-split">
          <div className="hero-text">
            <h1>Know your next <Glyph name="flag" tilt={-6} word="step" /> <span className="quiet">without a full consultation</span></h1>
            <p className="lede">GDI (Guided Decision Intelligence) is our consulting method as software. Answer questions about your business and get a ranked list of what to do next, with the reasoning shown. You decide, and our team can step in if you want help.</p>
            <div className="actions">
              <a className="btn btn-primary" href="#tools">Find your tool</a>
              <a className="btn btn-secondary" href={SITE.CALENDLY} target="_blank" rel="noopener">Talk to the team</a>
            </div>
            <p className="hero-note">Beacon and Luna have served more than 200 businesses</p>
          </div>
          <Rebus
            label="Your numbers, plus our method, equals your next steps in order"
            pieces={[
              { note: "your numbers", art: <Icon name="chart" /> },
              { note: "our method", tone: "navy", art: <Icon name="compass" /> },
              {
                note: "your next steps, in order",
                tone: "paper",
                art: (
                  <span className="rebus-list">
                    <span><b className="rank top">01</b>Reply to leads faster</span>
                    <span><b className="rank">02</b>Check stock every Friday</span>
                  </span>
                ),
              },
            ]}
          />
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="band">
            <h2>Your context in, ranked <Glyph name="target" tilt={5} word="decisions" /> out</h2>
            <p className="mb-0" style={{ maxWidth: "36rem" }}>The way our consultants review a business, built into software.</p>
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
            <h2>Start where your business is <Glyph name="pin" tilt={-5} word="today" /></h2>
          </div>
          <div className="panel tool-panel">
            <article className="tool">
              <span className="mark-tile"><Glyph name="spark" tilt={-4} /></span>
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
              <span className="mark-tile"><Glyph name="compass" tilt={5} /></span>
              <h3>Beacon</h3>
              <p className="what">Assess business health and know what to fix first</p>
              <ul className="checklist">
                <li>A health score for finance</li>
                <li>A health score for digital maturity</li>
                <li>Health scores for operations and growth</li>
                <li>A ranked list of what to fix first</li>
              </ul>
              <p className="muted" style={{ fontSize: "14px" }}>Free. Want a deeper advisory? <Link className="link" href="/platform/beacon#choose">Try Beacon Pro</Link>.</p>
              <Link className="btn btn-primary" href={SITE.BEACON_URL}>Check my business</Link>
            </article>
            <article className="tool">
              <span className="mark-tile"><Glyph name="megaphone" tilt={-5} /></span>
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

      <section className="section-tight">
        <div className="container">
          <div className="ledger">
            <Link className="ledger-row" href="/platform/loan-approval-model">
              <span className="rank">04</span>
              <div><h3>Loan Approval Model</h3><p className="for">A sample model for lenders</p></div>
              <p>Enter an applicant&apos;s details and see the approval probability in seconds. We build models like this on a lender&apos;s own data.</p>
              <span className="go"><Icon name="arrow" /></span>
            </Link>
          </div>
        </div>
      </section>
      <section className="on-card">
        <div className="container split">
          <div>
            <h2>Built to be <Glyph name="shield" tilt={-5} word="trusted" /> and <Glyph name="bolt" tilt={5} word="acted on" /></h2>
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
            <h2>Good to know</h2>
          </div>
          <div className="faq">
            <details><summary>Does GDI make decisions for me?</summary><p>No. GDI recommends and the leader decides. It does the analysis and shows its reasoning so you can make the call with confidence.</p></details>
            <details><summary>Which tool should I start with?</summary><p>Have an idea you haven't launched? Start with Stellar. Running a business and not sure what to fix first? Start with Beacon. Ready to market better? Start with Luna.</p></details>
            <details><summary>Can someone help me act on the results?</summary><p>Yes. The same consultants who designed GDI can help you carry out the plan, as a project, a retainer or fractional leadership. <Link href="/consulting">See consulting</Link>.</p></details>
            <details><summary>How much does it cost?</summary><p>Beacon and Beacon Pro are free to use. Book a free call and we&apos;ll walk you through access options for Luna and Stellar.</p></details>
            {/* TODO: replace with pricing once the subscription model is confirmed. */}
          </div>
        </div>
      </section>

      <Cta />
    </main>
  );
}
