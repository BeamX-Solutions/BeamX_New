import Link from "next/link";
import { Cta } from "@/components/Cta";
import { Icon } from "@/components/Icon";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata(
  null,
  "BeamX helps organizations make better decisions with data, AI, marketing and technology, then builds and runs what it recommends. Consulting, the GDI decision platform and US expansion support, from Lagos and the US.",
);

export default function HomePage() {
  return (
    <main id="main">
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="enter">
              <span className="kicker">Decision intelligence and consulting, in Lagos and the US</span>
              <h1 style={{ maxWidth: "15ch" }}>We turn your numbers into decisions, then help you carry them out</h1>
              <p className="lede">BeamX pulls your data, market and operations into one picture, ranks what to do next by impact, then builds, launches and runs it with you. You get a report every week.</p>
              <div className="actions">
                <a className="btn btn-primary" href={SITE.CALENDLY} target="_blank" rel="noopener">Book a free call</a>
                <Link className="btn btn-secondary" href="/platform">See the GDI tools</Link>
              </div>
              <p className="hero-note">Free 30-minute call, in Lagos and US time zones</p>
            </div>

            {/* Moment: the weekly Beacon report. Illustrative data. */}
            <div className="report enter enter-2" role="img" aria-label="Illustrative Beacon weekly decision report: health scores for finance 72, digital 48, operations 81 and growth 64, and three decisions ranked by impact.">
              <div aria-hidden="true">
                <div className="report-head">
                  <h3>Beacon weekly decision report</h3>
                  <span className="meta">Week of 30 Nov 2026</span>
                </div>
                <div className="report-scores">
                  <div className="score"><span>Finance</span><strong>72</strong><div className="bar"><i style={{ width: "72%" }}></i></div></div>
                  <div className="score low"><span>Digital</span><strong>48</strong><div className="bar"><i style={{ width: "48%" }}></i></div></div>
                  <div className="score"><span>Operations</span><strong>81</strong><div className="bar"><i style={{ width: "81%" }}></i></div></div>
                  <div className="score"><span>Growth</span><strong>64</strong><div className="bar"><i style={{ width: "64%" }}></i></div></div>
                </div>
                <div className="report-list-head">
                  <h4>What to fix first</h4>
                  <span className="meta">3 of 9</span>
                </div>
                <ol className="report-list">
                  <li><span className="rank top">01</span><span>Capture every lead from WhatsApp and the website<small>Most enquiries are never followed up</small></span><span className="impact">High impact</span></li>
                  <li><span className="rank">02</span><span>Reconcile POS, stock and cash every week<small>Closes the gap between sales and banked cash</small></span><span className="impact">High impact</span></li>
                  <li><span className="rank">03</span><span>Monthly KPI review with leadership<small>Five numbers, one page, one meeting</small></span><span className="impact">Medium</span></li>
                </ol>
                <p className="report-foot mb-0">GDI recommends, you decide. The BeamX team can help you act.</p>
              </div>
            </div>
          </div>

          {/* TODO: client names need written approval before going live (see company profile). */}
          <div className="trust">
            <p>Working with</p>
            <ul>
              <li>Perficient</li>
              <li>Nigerian Bar Association, Anaocha</li>
              <li>Maple Maven Designs</li>
              <li>University of Ibadan</li>
            </ul>
            <span className="count"><span className="figure">200+</span> businesses served by Beacon and Luna</span>
          </div>
        </div>
      </section>

      <section className="on-card">
        <div className="container">
          <p className="statement">Most firms either advise or sell you a tool. <span>BeamX does both. Our consultants build the platforms, run the campaigns and deliver the reports, and our GDI platform puts that same thinking into software.</span></p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <span className="kicker">One method for everything we do</span>
            <h2>See, decide, act</h2>
            <p>Clients kept asking the same question after every report: "So what do we do now?" So we stopped stopping at the report.</p>
          </div>
          <div className="method">
            <div className="method-step">
              <span className="rank">01</span>
              <h3>See</h3>
              <p>We pull your data, market and operations into one clear picture, so everyone is looking at the same numbers.</p>
            </div>
            <div className="method-step">
              <span className="rank">02</span>
              <h3>Decide</h3>
              <p>We turn that picture into a short list of decisions, ranked by impact, with the trade-offs spelled out.</p>
            </div>
            <div className="method-step">
              <span className="rank">03</span>
              <h3>Act</h3>
              <p>We build, launch and run what was decided, then report on it until it works.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="on-card">
        <div className="container">
          <div className="section-head">
            <span className="kicker">What we do</span>
            <h2>Four ways to work with BeamX</h2>
            <p>Hire the team, use the software, expand into the US, or learn with us for free. Each one runs on the same method.</p>
          </div>
          <div className="ledger">
            <Link className="ledger-row" href="/consulting">
              <span className="rank">01</span>
              <div><h3>Consulting</h3><p className="for">For SMEs, growing brands and professional associations</p></div>
              <p>Data, AI, marketing, technology and strategy work that ends in a decision, plus the team to carry it out. Projects, retainers or fractional leadership.</p>
              <span className="go"><Icon name="arrow" /></span>
            </Link>
            <Link className="ledger-row" href="/platform">
              <span className="rank">02</span>
              <div><h3>GDI Platform</h3><p className="for">For founders and business owners at every stage</p></div>
              <p>Beacon, Luna and Stellar, AI decision tools that turn your business context into clear, prioritized next steps.</p>
              <span className="go"><Icon name="arrow" /></span>
            </Link>
            <Link className="ledger-row" href="/us-expansion">
              <span className="rank">03</span>
              <div><h3>US Expansion</h3><p className="for">For Nigerian and African businesses entering the US, from 1 December 2026</p></div>
              <p>Delaware incorporation, compliance support and US go-to-market, with one partner that operates in both markets.</p>
              <span className="go"><Icon name="arrow" /></span>
            </Link>
            <Link className="ledger-row" href="/foundation">
              <span className="rank">04</span>
              <div><h3>BeamX Foundation</h3><p className="for">For students and recent graduates in Nigeria</p></div>
              <p>Free training, mentorship, competitions and fellowships in data, marketing and business, run with universities.</p>
              <span className="go"><Icon name="arrow" /></span>
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <span className="kicker">The GDI platform</span>
            <h2>A decision tool for each stage of your business</h2>
            <p>Each tool follows a structured business method, so results are consistent and explainable. Answer a few questions, get a ranked plan.</p>
          </div>
          <div className="tools">
            <article className="card tool lead">
              <span className="stage">For a running business</span>
              <h3>Beacon</h3>
              <p className="what">A health check across finance, digital maturity, operations and growth</p>
              <p className="gets">You get a score for each area and a ranked list of what to fix first, like the report at the top of this page.</p>
              <ul className="checklist">
                <li>Finance</li>
                <li>Digital maturity</li>
                <li>Operations</li>
                <li>Growth</li>
              </ul>
              <a className="btn btn-primary" href={SITE.BEACON_URL} target="_blank" rel="noopener">Check my business</a>
            </article>
            <div className="tools-side">
              <article className="card tool">
                <span className="stage">For an idea</span>
                <h3>Stellar</h3>
                <p className="gets">Validates an idea before money is spent: viability, competition, revenue potential and the questions to answer before launch.</p>
                <a className="link" href={SITE.STELLAR_URL} target="_blank" rel="noopener">Test my idea <Icon name="arrow" /></a>
              </article>
              <article className="card tool">
                <span className="stage">For growth</span>
                <h3>Luna</h3>
                <p className="gets">An execution-ready marketing plan: target market, core message, channels, a content calendar and weekly KPIs. Based on the one-page marketing plan method popularized by Allan Dib.</p>
                <a className="link" href={SITE.LUNA_URL} target="_blank" rel="noopener">Build my plan <Icon name="arrow" /></a>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* TODO: client names need written approval; add verified results where the profile says [ADD VERIFIED RESULT]. */}
      <section className="on-card">
        <div className="container">
          <div className="section-head">
            <span className="kicker">Selected work</span>
            <h2>We build and run what we recommend</h2>
          </div>
          <div className="ledger">
            <Link className="ledger-row" href="/work#perficient">
              <span className="rank">01</span>
              <div><h3>Perficient</h3><p className="for">Premium chauffeur and logistics, Abuja and Lagos</p></div>
              <p>A fully automated December advance-booking campaign that reached 7,000 people. We're now their fractional marketing team.</p>
              <span className="go"><Icon name="arrow" /></span>
            </Link>
            <Link className="ledger-row" href="/work#nba-anaocha">
              <span className="rank">02</span>
              <div><h3>Nigerian Bar Association, Anaocha Branch</h3><p className="for">Professional association</p></div>
              <p>A membership portal and a remuneration portal aligned with the Legal Practitioners Remuneration Order 2023, under a formal SLA.</p>
              <span className="go"><Icon name="arrow" /></span>
            </Link>
            <Link className="ledger-row" href="/work#maple-maven">
              <span className="rank">03</span>
              <div><h3>Maple Maven Designs</h3><p className="for">Interior design studio</p></div>
              <p>Org design, SOPs, approval workflows and internal controls for a studio slowed by late approvals and rework.</p>
              <span className="go"><Icon name="arrow" /></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="on-navy">
        <div className="container">
          <div className="section-head">
            <span className="kicker">Why clients choose BeamX</span>
            <h2>Advice is not enough</h2>
          </div>
          <div className="reasons">
            <div className="reason"><h4>We build what we recommend</h4><p>Strategy, software and campaigns from one team, so nothing gets lost in the handover.</p></div>
            <div className="reason"><h4>We report every week</h4><p>You always know what changed, why it changed, and what the next move is.</p></div>
            <div className="reason"><h4>We know both markets</h4><p>Rooted in Nigeria and operating in the US, with local payments, channels and realities built in.</p></div>
            <div className="reason"><h4>AI with a human in charge</h4><p>Our platform does the analysis. Leaders make the call, and our consultants help carry it out.</p></div>
          </div>
        </div>
      </section>

      <section className="on-card">
        <div className="container founder">
          <img src="/assets/obinna-headshot.jpeg" alt="Obinna Nweke, Founder and CEO of BeamX Solutions" width="345" height="230" loading="lazy" />
          <div>
            <span className="kicker">Led by a decision scientist</span>
            <blockquote>Small, well-made decisions compound into growth</blockquote>
            <p className="who"><strong>Obinna Nweke</strong>, Founder and CEO. Formerly Decision Scientist at The Marketing Store Worldwide, supporting campaigns for McDonald's, T-Mobile and Samsung.</p>
            <ul className="creds">
              <li>MS Applied Statistics and Decision Analytics</li>
              <li>MBA, Artificial Intelligence</li>
              <li>CIM Chartered Marketer</li>
            </ul>
            <p className="mt-32 mb-0"><Link className="link" href="/about">About BeamX and the team <Icon name="arrow" /></Link></p>
          </div>
        </div>
      </section>

      <section>
        <div className="container split">
          <div>
            <span className="kicker">BeamX Foundation</span>
            <h2>Share what we know</h2>
            <p className="lede">Our not-for-profit arm partners with universities to give students free, practical training in data, marketing and business, and a path into their first role.</p>
            <Link className="link" href="/foundation">Programs and how to support them <Icon name="arrow" /></Link>
          </div>
          <div className="rows">
            <div className="row"><h4>Free training</h4><p>Workshops and courses in data, analytics, marketing and strategy</p></div>
            <div className="row"><h4>Competitions</h4><p>Case and analytics challenges built on real business problems</p></div>
            <div className="row"><h4>Fellowship</h4><p>A selective program with mentorship and real project work</p></div>
            <div className="row"><h4>Keynotes</h4><p>Guest lectures for partner departments and student bodies</p></div>
          </div>
        </div>
      </section>

      <Cta />
    </main>
  );
}
