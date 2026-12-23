import Link from "next/link";
import { Cta } from "@/components/Cta";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";
import { Icon } from "@/components/Icon";
import { Glyph } from "@/components/Glyph";
import { Rebus } from "@/components/Rebus";
import { ToolsStrip } from "@/components/ToolsStrip";

export const metadata = pageMetadata(
  "Consulting",
  "BeamX consultants start from your data: what it says about how you operate, where money comes in and where it leaks. Then our strategy, data, development and marketing teams act on it with you.",
  "/consulting",
);

export default function ConsultingPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="container hero-split">
          <div className="hero-text">
            <h1>We <Glyph name="eye" tilt={-5} word="review" /> your business, <span className="quiet">then</span> <Glyph name="code" tilt={5} word="build" /> <span className="quiet">what it needs</span></h1>
            <p className="lede">Our consultants start from your data: how you operate, how money comes in and where it leaks. You get a ranked plan built on your own numbers, and our teams carry it out with you.</p>
            <div className="actions">
              <a className="btn btn-primary" href={SITE.CALENDLY} target="_blank" rel="noopener">Book a free call</a>
              <a className="btn btn-secondary" href="#engagement">How engagements work</a>
            </div>
          </div>
          <Rebus
            label="Your business, plus a proper review, equals work that is built, launched and tracked"
            pieces={[
              { note: "your business", art: <Icon name="building" /> },
              { note: "a proper review", photo: "/assets/home/consulting.jpg" },
              { note: "built, launched, tracked", tone: "hot", art: <><Icon name="code" /><Icon name="megaphone" /><Icon name="trend" /></> },
            ]}
          />
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <nav className="chips" aria-label="Practice areas">
            <a className="chip" href="#strategy">Strategy and operations</a>
            <a className="chip" href="#technology">Technology and platforms</a>
            <a className="chip" href="#marketing">Marketing and growth</a>
            <a className="chip" href="#ai">AI strategy and implementation</a>
            <a className="chip" href="#data">Data and decision science</a>
          </nav>
        </div>
      </section>

      <section className="on-card">
        <div className="container">
          <div className="section-head">
            <h2>Five practice areas, one <Glyph name="users" tilt={-5} word="team" /></h2>
            <p>The review shows which of these you need. The right people take it from there.</p>
          </div>

          <div className="services">
            <div className="service" id="strategy">
              <div>
                <span className="mark-tile"><Glyph name="fork" tilt={-5} /></span>
                <h3>Strategy and operations</h3>
                <p className="desc">Structure, processes and controls so the business runs well as it grows.</p>
              </div>
              <ul className="checklist">
                <li>Business plans and growth strategy</li>
                <li>Organization design: structure, roles and job descriptions</li>
                <li>SOPs, approval workflows and internal controls</li>
                <li>Pricing, menu and unit economics</li>
                <li>Team training and hiring support</li>
              </ul>
            </div>

            <div className="service" id="technology">
              <div>
                <span className="mark-tile"><Glyph name="code" tilt={4} /></span>
                <h3>Technology and platforms</h3>
                <p className="desc">We build the systems the plan calls for, from booking sites to member portals.</p>
              </div>
              <ul className="checklist">
                <li>Websites with bookings, reservations and payments</li>
                <li>Membership portals and member records systems</li>
                <li>Payment, remuneration and billing platforms</li>
                <li>Workflow automation and integrations</li>
                <li>AI assistants built on your own business context</li>
              </ul>
            </div>

            <div className="service" id="marketing">
              <div>
                <span className="mark-tile"><Glyph name="megaphone" tilt={-4} /></span>
                <h3>Marketing and growth</h3>
                <p className="desc">From launch plan to running campaigns, with a fractional CMO when you need senior leadership without a full-time hire.</p>
              </div>
              <ul className="checklist">
                <li>Go-to-market and launch plans</li>
                <li>Fractional CMO and marketing team on retainer</li>
                <li>Campaign strategy, creative direction and marketing automation</li>
                <li>Customer acquisition and lead capture systems</li>
                <li>Loyalty, referral and retention programs</li>
                <li>Brand guides, PR and influencer coordination</li>
              </ul>
            </div>

            <div className="service" id="ai">
              <div>
                <span className="mark-tile"><Glyph name="spark" tilt={5} /></span>
                <h3>AI strategy and implementation</h3>
                <p className="desc">Find where AI saves time, cuts costs or grows revenue, then put it to work safely with a person in charge.</p>
              </div>
              <ul className="checklist">
                <li>AI readiness assessments</li>
                <li>AI strategy and use cases ranked by impact and effort</li>
                <li>Custom AI assistants and agents built on your own data</li>
                <li>Workflow automation for customer service, reporting, content and lead follow-up</li>
                <li>Data preparation so AI works from clean, reliable inputs</li>
                <li>AI governance: data privacy, human review and usage policies</li>
                <li>Team training on using AI tools safely and productively</li>
              </ul>
            </div>

            <div className="service" id="data">
              <div>
                <span className="mark-tile"><Glyph name="chart" tilt={-5} /></span>
                <h3>Data and decision science</h3>
                <p className="desc">Delivered as BeamX Orbit: your data in one place, models that answer real business questions, and a team to act on them.</p>
                <p className="mt-16 mb-0"><Link className="link" href="/orbit">See BeamX Orbit <Icon name="arrow" /></Link></p>
              </div>
              <ul className="checklist">
                <li>Data audits, pipelines and one cloud warehouse</li>
                <li>Live dashboards and automated reports</li>
                <li>Customer analytics: segments, lifetime value, churn</li>
                <li>Marketing analytics: attribution, mix modelling, CAC</li>
                <li>Predictive analytics: revenue and demand forecasts</li>
                <li>Profitability analytics: margins, pricing, revenue leakage</li>
                <li>AI agents that act on model outputs, within your limits</li>
                <li>Monthly strategy reviews with leadership</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container split center">
          <div>
            <h2>Where we do our best <Glyph name="trophy" tilt={5} word="work" /></h2>
            <p className="lede mb-0">We know the numbers, channels and day-to-day realities of these sectors.</p>
          </div>
          <div className="chips">
            <span className="chip">Banks and microfinance banks</span>
            <span className="chip">Fintechs and lenders</span>
            <span className="chip">Retail and e-commerce</span>
            <span className="chip">Transport and logistics</span>
            <span className="chip">Professional bodies</span>
            <span className="chip">Hospitality and restaurants</span>
            <span className="chip">Interior design and creative studios</span>
            <span className="chip">Startups and SMEs</span>
          </div>
        </div>
      </section>

      <section className="on-card">
        <div className="container">
          <div className="section-head">
            <h2>Four steps, starting with a free <Glyph name="phone" tilt={-5} word="call" /></h2>
          </div>
          <div className="steps">
            <div className="step"><span className="rank top">01</span><h4>Discovery call</h4><p>We learn your goals, numbers and constraints.</p><span className="meta note">Free, 30 minutes</span></div>
            {/* TODO: add review length once confirmed, e.g. "2 to 3 weeks" */}
            <div className="step"><span className="rank">02</span><h4>Business review</h4><p>We go through your operations, income and costs, then deliver a written plan with the first moves ranked by impact.</p></div>
            <div className="step"><span className="rank">03</span><h4>Build and launch</h4><p>Each part of the plan goes to the right team, such as development or marketing.</p></div>
            <div className="step"><span className="rank">04</span><h4>Track and improve</h4><p>We run it, share weekly updates and monthly reports, and adjust as results come in.</p></div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <h2>Three ways to <Glyph name="bolt" tilt={-5} word="start" /> <span className="quiet">this month</span></h2>
            <p>Fixed scope, fixed price, and a clear thing you walk away with.</p>
          </div>
          <div className="packages">
            <article className="card package featured">
              <div className="top-line"><span className="meta">Data and decision science</span></div>
              <h3>BeamX Orbit</h3>
              <p className="for">Your data connected, live dashboards and alerts, and a team that helps you act on them. Three packages to grow through.</p>
              <div className="price"><strong>From ₦3.5M setup</strong><span>Then from ₦500k a month, live in about 30 days</span></div>
              <Link className="btn btn-primary" href="/orbit">See BeamX Orbit</Link>
            </article>
            <article className="card package">
              <div className="top-line"><span className="meta">Data and decision science</span></div>
              <h3>Business Reporting</h3>
              <p className="for">A live dashboard, a plain-English report every month, and an AI agent that answers questions about your numbers.</p>
              <div className="price"><strong>From $597 for 3 months</strong><span>Or $995 for 6 months, with the first month free</span></div>
              <Link className="btn btn-secondary" href="/consulting/business-reporting">See Business Reporting</Link>
            </article>
            <article className="card package">
              <div className="top-line"><span className="meta">Marketing and growth</span></div>
              <h3>Marketing Plan Workshop</h3>
              <p className="for">One guided session where we build a practical marketing plan around your customers, budget and goals.</p>
              <div className="price"><strong>₦100,000</strong><span>One 60-minute session on Zoom, plan in hand at the end</span></div>
              <Link className="btn btn-secondary" href="/consulting/marketing-plan-workshop">See the workshop</Link>
            </article>
          </div>
        </div>
      </section>
      <section id="engagement">
        <div className="container">
          <div className="section-head">
            <h2>Pick the <Glyph name="layers" tilt={5} word="shape" /> that fits</h2>
            <p>Not sure which one? That's what the free call is for.</p>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th scope="col">Model</th><th scope="col">Best for</th><th scope="col">What you get</th></tr></thead>
              <tbody>
                <tr><td><strong>Orbit package</strong></td><td>Turning scattered data into decisions</td><td>Launch, Core or Command: a setup fee, then monthly. <Link className="link" href="/orbit#packages">See packages</Link></td></tr>
                <tr><td><strong>Project</strong></td><td>A defined build or launch</td><td>Fixed scope, fixed fee, clear deliverables</td></tr>
                <tr><td><strong>Retained partnership</strong></td><td>Ongoing growth</td><td>A dedicated BeamX team that builds, tracks and improves, with monthly strategy sessions</td></tr>
                <tr><td><strong>Fractional leadership</strong></td><td>No in-house CMO or analytics lead</td><td>Senior marketing or data leadership, part time</td></tr>
                <tr><td><strong>Platform subscription</strong></td><td>Owners who want self-serve tools</td><td>Access to Beacon, Luna and Stellar. <Link className="link" href="/platform">See the platform</Link></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="on-card">
        <div className="container">
          <div className="section-head">
            <h2>Tools we <Glyph name="code" tilt={5} word="build with" /></h2>
            <p>We work in the platforms you already use, or set up the right ones.</p>
          </div>
          <ToolsStrip />
        </div>
      </section>
      <section>
        <div className="container narrow">
          <div className="section-head">
            <h2>Good to know</h2>
          </div>
          <div className="faq">
            <details><summary>How long does it take to get started?</summary><p>Usually within a week of the first call. Audits and workshops take 2 to 4 weeks from start to finish, and a Business Reporting dashboard takes 2 to 3 weeks to build, depending on how your data is set up today.</p></details>
            <details><summary>What do you need from us?</summary><p>Usually your sales records, customer data, expenses and any reports you already run. Accounting software, a CRM or a spreadsheet is enough to start. We tell you exactly what we need before we begin.</p></details>
            <details><summary>What if we don't have much data yet?</summary><p>That's fine. Many clients start with very little, and we help you decide what to track from here. Even basic records usually tell us something useful.</p></details>
            <details><summary>Is our data safe with you?</summary><p>Yes. We sign an NDA before any engagement, keep your data confidential and never share it with third parties. See our <Link href="/privacy-policy">privacy policy</Link>.</p></details>
            <details><summary>Do we need to be technical?</summary><p>No. Everything we deliver is in plain English, and dashboards are built to be read without a data background. If something is unclear, we explain it until it isn't.</p></details>
            <details><summary>Can we see an example first?</summary><p>Yes. On the free call we'll show you a sample deliverable that fits your business, so you know what you're getting before you commit.</p></details>
            <details><summary>What if we want to stop?</summary><p>There are no long-term contracts. Monthly services can be cancelled with 30 days&apos; notice.</p></details>
            <details><summary>Can you work with the systems we already have?</summary><p>Yes. We build around your existing tools wherever we can, and only suggest new ones when they clearly pay for themselves.</p></details>
          </div>
        </div>
      </section>
      <Cta />
    </main>
  );
}
