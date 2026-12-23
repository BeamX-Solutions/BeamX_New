import Link from "next/link";
import { Cta } from "@/components/Cta";
import { Glyph } from "@/components/Glyph";
import { Icon } from "@/components/Icon";
import { Rebus } from "@/components/Rebus";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata(
  "Business Reporting",
  "A live dashboard of the numbers that matter, a plain-English report every month, and an AI agent that answers questions about your business. From $597 for 3 months.",
  "/consulting/business-reporting",
);

const PAYSTACK = {
  quarterly: "https://paystack.shop/pay/beamxsolutions-quarterly",
  semiAnnual: "https://paystack.shop/pay/beamxsolutions-6months",
};

export default function BusinessReportingPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="container hero-split">
          <div className="hero-text">
            <span className="kicker"><Link href="/consulting#data">Consulting</Link> · Data and decision science</span>
            <h1>Your numbers, <Glyph name="chart" tilt={-6} word="every month," /> <span className="quiet">in plain English</span></h1>
            <p className="lede">We pull your data into one live dashboard, write you a report every month on what&apos;s working and what isn&apos;t, and give you an AI agent that answers questions about your business on demand.</p>
            <div className="actions">
              <a className="btn btn-primary" href="#plans">See plans</a>
              <a className="btn btn-secondary" href={SITE.CALENDLY} target="_blank" rel="noopener">Talk it through first</a>
            </div>
            <p className="hero-note">Dashboard live in 2 to 3 weeks</p>
          </div>
          <Rebus
            label="Your scattered data, plus our analysts, equals one dashboard and a monthly report"
            pieces={[
              { note: "scattered data", art: <Icon name="layers" /> },
              { note: "our analysts", tone: "navy", art: <Icon name="eye" /> },
              {
                note: "one view, every month",
                tone: "paper",
                art: (
                  <span className="rebus-list">
                    <span><b className="rank top">01</b>Revenue up 8% on May</span>
                    <span><b className="rank">02</b>Cut the slowest product</span>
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
            <h2>Three things, <Glyph name="layers" tilt={5} word="one service" /></h2>
          </div>
          <div className="services">
            <div className="service">
              <div>
                <span className="mark-tile"><Glyph name="chart" tilt={-5} /></span>
                <h3>Business health dashboard</h3>
                <p className="desc">One screen with everything that matters about your business, updated as it happens.</p>
              </div>
              <ul className="checklist">
                <li>Your key numbers in one place, from every source</li>
                <li>Clear enough to share with your team or investors</li>
                <li>Built around your business, not a template</li>
              </ul>
            </div>
            <div className="service">
              <div>
                <span className="mark-tile"><Glyph name="book" tilt={4} /></span>
                <h3>Monthly intelligence report</h3>
                <p className="desc">A report in plain English: what&apos;s working, what isn&apos;t, and what to do next.</p>
              </div>
              <ul className="checklist">
                <li>Where to invest more, and where to cut</li>
                <li>How you compare with businesses like yours</li>
                <li>Recommendations ranked by return</li>
              </ul>
            </div>
            <div className="service">
              <div>
                <span className="mark-tile"><Glyph name="spark" tilt={-4} /></span>
                <h3>24/7 AI business agent</h3>
                <p className="desc">Ask about your business in Slack or on the web, and get answers backed by your real numbers.</p>
              </div>
              <ul className="checklist">
                <li>Like an analyst on call for the whole team</li>
                <li>Removes the hours spent digging for basic facts</li>
                <li>Built on your data, not a generic chatbot</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="on-card">
        <div className="container">
          <figure className="quote quote-wide">
            <blockquote>&ldquo;Partnering with BeamX cut our reporting time by 75%. We&apos;re making faster decisions, with clearer data and far less confusion. It&apos;s been a game-changer for how we operate.&rdquo;</blockquote>
            <figcaption>
              <img src="/assets/people/franklin-chigozie.jpg" alt="" width={48} height={48} loading="lazy" />
              <span><strong>Franklin Chigozie</strong>Co-founder, Affixdot</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="plans">
        <div className="container">
          <div className="section-head">
            <h2>Pick a <Glyph name="calendar" tilt={-5} word="plan" /></h2>
            <p>Both include everything above. Pay securely through Paystack.</p>
          </div>
          <div className="packages packages-2">
            <article className="card package">
              <div className="top-line"><span className="meta">3 months</span></div>
              <h3>Quarterly</h3>
              <p className="for">A full quarter to set up, learn your numbers and act on them.</p>
              <div className="price"><strong className="figure">$597</strong><span>for 3 months</span></div>
              <ul className="checklist">
                <li>Dashboard set up for your business</li>
                <li>A report every month</li>
                <li>AI agent access</li>
              </ul>
              <a className="btn btn-secondary" href={PAYSTACK.quarterly} target="_blank" rel="noopener">Start quarterly</a>
            </article>
            <article className="card package featured">
              <div className="top-line"><span className="meta">6 months</span><span className="meta">Most popular</span></div>
              <h3>Semi-annual</h3>
              <p className="for">Six months of reporting, with your first month free.</p>
              <div className="price"><strong className="figure">$995</strong><span>for 6 months, saving $199 against two quarters</span></div>
              <ul className="checklist">
                <li>Everything in Quarterly</li>
                <li>First month free</li>
                <li>A strategy session every quarter</li>
                <li>A custom ROI dashboard</li>
              </ul>
              <a className="btn btn-primary" href={PAYSTACK.semiAnnual} target="_blank" rel="noopener">Start semi-annual</a>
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
            <details><summary>What if our data is messy?</summary><p>That&apos;s normal. Cleaning it up is part of the service: we turn scattered spreadsheets and exports into numbers you can trust.</p></details>
            <details><summary>What do you need from us?</summary><p>Access to where your numbers live today: sales records, your accounting or POS system, a CRM, or spreadsheets. We tell you exactly what we need on the first call.</p></details>
            <details><summary>How long until the dashboard is live?</summary><p>Usually 2 to 3 weeks, depending on how your data is set up today.</p></details>
            <details><summary>Will this work for our industry?</summary><p>Yes. Everything is built around your business, and we have done this for logistics, hospitality, creative studios and platform businesses. <Link href="/work">See our work</Link>.</p></details>
            <details><summary>How is this different from BeamX Orbit?</summary><p>Business Reporting is the lighter start: one dashboard, a monthly report and an AI agent. <Link href="/orbit">BeamX Orbit</Link> goes further, with more data sources in one warehouse, predictive and customer models, alerts, AI agents that act on the results, and regular strategy reviews.</p></details>
            <details><summary>What happens when the plan ends?</summary><p>Plans are paid up front for 3 or 6 months, with no long-term contract. Renew if it&apos;s paying for itself, or stop.</p></details>
          </div>
        </div>
      </section>

      <Cta />
    </main>
  );
}
