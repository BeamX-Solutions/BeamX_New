import Link from "next/link";
import { Cta } from "@/components/Cta";
import { Icon } from "@/components/Icon";
import { pageMetadata } from "@/lib/metadata";
import { Glyph } from "@/components/Glyph";
import { Rebus } from "@/components/Rebus";
import { Results } from "@/components/Results";
import { Testimonials } from "@/components/Testimonials";

export const metadata = pageMetadata(
  "Our Work",
  "Selected BeamX work: lifetime value, forecasting, attrition and maintenance models, campaigns and a bookings channel for Perficient, digital infrastructure for the Nigerian Bar Association Anaocha Branch, structure and growth systems for Maple Maven Designs, and an insights platform for Affixdot.",
  "/work",
);

export default function WorkPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="container hero-split">
          <div className="hero-text">
            <h1><Glyph name="megaphone" tilt={-5} word="Campaigns," /> <Glyph name="layers" tilt={5} word="platforms" /> and <Glyph name="building" tilt={-4} word="structure" /> <span className="quiet">we built and ran</span></h1>
            <p className="lede">Planned and built by one company, for businesses and professional bodies in Nigeria. Further down: the models behind our decision science work.</p>
          </div>
          <Rebus
            label="Work for Perficient, Maple Maven Designs and the Nigerian Bar Association, Anaocha Branch"
            signs={["+", "+"]}
            pieces={[
              { note: "a campaign", photo: "/assets/home/perficient.jpg" },
              { note: "a structure", photo: "/assets/home/maple-maven.jpg" },
              { note: "a platform", photo: "/assets/home/nba-anaocha.jpg" },
            ]}
          />
        </div>
      </section>

      {/* TODO: every client name below needs written approval before going live
           (testimonials and Affixdot are approved). The before/after results
           come from the previous site's case studies: confirm them with each client. */}
      <section className="section-tight">
        <div className="container">
          <div className="cases">
            <article className="case" id="perficient">
              <div>
                <p className="client">Perficient</p>
                <p className="sector">Premium chauffeur and logistics, Abuja and Lagos</p>
                <span className="meta">Campaign automation · Fractional marketing · Repositioning</span>
              </div>
              <div>
                <h3>A December campaign that ran itself</h3>
                <p>BeamX designed and fully automated a December 2025 advance-booking campaign, built on the GDI framework. BeamX now serves as Perficient's fractional marketing team and is leading its 2026 repositioning as a city brand, including partnerships with premium event organizers.</p>
                <div className="figures">
                  <div><strong>7,000</strong><span>people reached</span></div>
                </div>
                <p className="mt-32">It started with a bookings channel. Requests used to arrive only by phone and email, so leads slipped through. BeamX built a bookings page with instant quote requests, sent every lead straight to the sales team, and ran geo-targeted Google and social ads to fill it.</p>
                <Results rows={[
                  ["Online booking requests", "None, manual only", "50+ a month"],
                  ["Time to respond to a lead", "24 to 48 hours", "Under 2 hours"],
                  ["Ad click-through rate", "No ads", "4.2%"],
                  ["Visitor-to-lead conversion", "No page", "12%"],
                ]} />
              </div>
            </article>

            <article className="case" id="nba-anaocha">
              <div>
                <p className="client">Nigerian Bar Association, Anaocha Branch</p>
                <p className="sector">Professional association</p>
                <span className="meta">Membership portal · Remuneration platform · SLA</span>
              </div>
              <div>
                <h3>Digital infrastructure for a professional body</h3>
                <p className="mb-0">BeamX built a membership portal for member records and services, and a remuneration portal aligned with the Legal Practitioners Remuneration Order 2023, delivered and supported under a formal service level agreement.</p>
              </div>
            </article>

            <article className="case" id="maple-maven">
              <div>
                <p className="client">Maple Maven Designs</p>
                <p className="sector">Interior design studio</p>
                <span className="meta">Organization design · SOPs and controls · Training</span>
              </div>
              <div>
                <h3>Structure for a growing studio</h3>
                <p>Late approvals were causing project delays and rework. BeamX delivered an org design and org chart, SOPs, job descriptions, approval workflows and internal controls, then trained the team to run them.</p>
                <p>Alongside the structure, we rebuilt how the studio wins work: a website built to convert enquiries, a CRM and invoicing system that tracks each client from first enquiry to payment, automated onboarding, a live KPI dashboard and monthly advisory sessions on pricing and positioning.</p>
                <Results rows={[
                  ["Lead conversion rate", "About 4%", "12%"],
                  ["Quotes that close", "1 in 5", "1 in 2"],
                  ["Client onboarding", "3 to 5 days", "Under 24 hours, automated"],
                  ["Revenue visibility", "Manual and late", "Live dashboard"],
                ]} />
              </div>
            </article>

            <article className="case" id="affixdot">
              <div>
                <p className="client">Affixdot</p>
                <p className="sector">Events and content platform</p>
                <span className="meta">Analytics dashboard · Feedback system · Behavioural insights</span>
              </div>
              <div>
                <h3>One view of a fast-growing platform</h3>
                <p>Affixdot connects organizers with audiences through events and articles. It was growing quickly with data spread across tools and no view of what users did. BeamX built a real-time dashboard for engagement and event performance, automated surveys at key moments (including post-event and NPS), and a behavioural insights engine for funnels, retention and churn alerts.</p>
                <Results rows={[
                  ["Manual reporting time", "High", "75% less"],
                  ["Performance tracking", "Manual", "Fully automated"],
                  ["Organizers using the analytics", "No analytics", "90%"],
                  ["Feedback response rate", "Low", "65% higher"],
                ]} />
              </div>
            </article>
            <article className="case" id="gdi">
              <div>
                <p className="client">GDI products</p>
                <p className="sector">Beacon and Luna</p>
                <span className="meta">Decision support at scale</span>
              </div>
              <div>
                <h3>Health scores and marketing plans for 200+ businesses</h3>
                <p>Beacon and Luna have given more than 200 businesses health scores, ranked action lists and execution-ready marketing plans.</p>
                <div className="figures">
                  <div><strong>200+</strong><span>businesses served</span></div>
                </div>
                <p className="mt-32 mb-0"><Link className="link" href="/platform">Explore the GDI platform <Icon name="arrow" /></Link></p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="on-card" id="projects">
        <div className="container">
          <div className="section-head">
            <h2>The methods, <Glyph name="chart" tilt={5} word="applied" /></h2>
            <p>Selected data science projects. Client names are left out. These are the models behind <Link href="/orbit#practices">BeamX Orbit</Link>.</p>
          </div>
          <div className="cases">
            <article className="case" id="customer-value">
              <div>
                <p className="client">Customer value</p>
                <p className="sector">Customer analytics</p>
                <span className="meta">RFM segmentation · Segment transitions · Lifetime value</span>
              </div>
              <div>
                <h3>Which customers are worth investing in?</h3>
                <p className="mb-0">Segmented 18,417 customers by recency, frequency and spend, projected how they move between segments 10 years ahead, and calculated discounted lifetime value. Each customer was then scored by purchase probability × expected spend.</p>
              </div>
            </article>
            <article className="case" id="revenue-forecasting">
              <div>
                <p className="client">Revenue forecasting</p>
                <p className="sector">Predictive analytics</p>
                <span className="meta">ARIMA · ARIMAX · Macroeconomic drivers</span>
              </div>
              <div>
                <h3>How will regional sales move with the economy?</h3>
                <p className="mb-0">Built ARIMA and ARIMAX models of monthly regional sales with GDP and inflation as drivers, checked with autocorrelation diagnostics and residual tests.</p>
              </div>
            </article>
            <article className="case" id="attrition">
              <div>
                <p className="client">Attrition</p>
                <p className="sector">Predictive analytics</p>
                <span className="meta">Logistic regression · Priority ranking</span>
              </div>
              <div>
                <h3>Who is likely to leave, and who matters most?</h3>
                <p className="mb-0">Modelled the drivers of employee attrition with logistic regression, then ranked people by probability of leaving × performance to set retention priorities.</p>
              </div>
            </article>
            <article className="case" id="predictive-maintenance">
              <div>
                <p className="client">Predictive maintenance</p>
                <p className="sector">Operational performance</p>
                <span className="meta">Survival models · Maintenance priorities</span>
              </div>
              <div>
                <h3>Which equipment will fail next?</h3>
                <p className="mb-0">Used survival models to estimate each machine&apos;s remaining lifetime and produced a prioritised list for maintenance before failure.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <h2>In their <Glyph name="mic" tilt={-5} word="words" /></h2>
          </div>
          <Testimonials />
        </div>
      </section>

      <Cta />
    </main>
  );
}
