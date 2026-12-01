import Link from "next/link";
import { Cta } from "@/components/Cta";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata(
  "Consulting",
  "BeamX works inside your business as your data, AI, marketing and technology partner, with daily, weekly and monthly reporting and the team to act on it.",
);

export default function ConsultingPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="container">
          <span className="kicker">Consulting</span>
          <h1>Your data, AI, marketing and technology partner, from plan to results</h1>
          <p className="lede">We work inside client businesses, often on retainer. You get daily, weekly and monthly reporting that explains what changed and what to do next, plus the team to act on it.</p>
          <div className="actions">
            <a className="btn btn-primary" href={SITE.CALENDLY} target="_blank" rel="noopener">Book a free call</a>
            <a className="btn btn-secondary" href="#engagement">How engagements work</a>
          </div>
        </div>
      </section>

      <section className="section-tight" style={{ paddingTop: "0" }}>
        <div className="container">
          <nav className="chips" aria-label="Practice areas">
            <a className="chip" href="#data">Data and decision support</a>
            <a className="chip" href="#ai">AI strategy and implementation</a>
            <a className="chip" href="#marketing">Marketing and growth</a>
            <a className="chip" href="#technology">Technology and platforms</a>
            <a className="chip" href="#strategy">Strategy and operations</a>
          </nav>
        </div>
      </section>

      <section className="on-card">
        <div className="container">
          <div className="section-head">
            <span className="kicker">What we do</span>
            <h2>Five practice areas, one team</h2>
            <p>Every piece of work ends in a decision, and every decision gets carried out.</p>
          </div>

          <div className="services">
            <div className="service" id="data">
              <div>
                <h3>Data and decision support</h3>
                <p className="desc">One clear picture of your business, reported on a rhythm your leadership can actually use.</p>
              </div>
              <ul className="checklist">
                <li>Data audits, database setup and source integration</li>
                <li>KPI frameworks and target setting</li>
                <li>Dashboards and automated daily, weekly and monthly reports</li>
                <li>Sales, POS, stock and cash reconciliation analysis</li>
                <li>Financial models, budgets and scenario planning</li>
                <li>Monthly strategy sessions with leadership</li>
              </ul>
            </div>

            <div className="service" id="ai">
              <div>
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

            <div className="service" id="marketing">
              <div>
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

            <div className="service" id="technology">
              <div>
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

            <div className="service" id="strategy">
              <div>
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
          </div>
        </div>
      </section>

      <section>
        <div className="container split center">
          <div>
            <span className="kicker">Industries</span>
            <h2>Where we do our best work</h2>
            <p className="lede mb-0">We know the numbers, channels and day-to-day realities of these sectors.</p>
          </div>
          <div className="chips">
            <span className="chip">Hospitality and restaurants</span>
            <span className="chip">Transport and logistics</span>
            <span className="chip">Professional associations</span>
            <span className="chip">Interior design and creative studios</span>
            <span className="chip">Retail and e-commerce</span>
            <span className="chip">Startups and SMEs</span>
          </div>
        </div>
      </section>

      <section className="on-card">
        <div className="container">
          <div className="section-head">
            <span className="kicker">How we work</span>
            <h2>Four steps, starting with a free call</h2>
          </div>
          <div className="steps">
            <div className="step"><span className="rank top">01</span><h4>Discovery call</h4><p>We learn your goals, numbers and constraints.</p><span className="meta note">Free, 30 minutes</span></div>
            {/* TODO: add diagnostic length once confirmed, e.g. "2 to 3 weeks" */}
            <div className="step"><span className="rank">02</span><h4>Diagnostic</h4><p>We map where you stand and deliver a written plan with the first moves ranked by impact.</p></div>
            <div className="step"><span className="rank">03</span><h4>Build and launch</h4><p>We set up the data, systems and campaigns the plan calls for.</p></div>
            <div className="step"><span className="rank">04</span><h4>Run and report</h4><p>Weekly updates, monthly reports and a monthly strategy session, adjusted as results come in.</p></div>
          </div>
        </div>
      </section>

      <section id="engagement">
        <div className="container">
          <div className="section-head">
            <span className="kicker">Engagement models</span>
            <h2>Pick the shape that fits</h2>
            <p>Not sure which one? That's what the free call is for.</p>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th scope="col">Model</th><th scope="col">Best for</th><th scope="col">What you get</th></tr></thead>
              <tbody>
                <tr><td><strong>Project</strong></td><td>A defined build or launch</td><td>Fixed scope, fixed fee, clear deliverables</td></tr>
                <tr><td><strong>Retained partnership</strong></td><td>Ongoing growth and reporting</td><td>A dedicated BeamX team, monthly reports and strategy sessions</td></tr>
                <tr><td><strong>Fractional leadership</strong></td><td>No in-house CMO or analytics lead</td><td>Senior marketing or data leadership, part time</td></tr>
                <tr><td><strong>Platform subscription</strong></td><td>Owners who want self-serve tools</td><td>Access to Beacon, Luna and Stellar. <Link className="link" href="/platform">See the platform</Link></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Cta />
    </main>
  );
}
