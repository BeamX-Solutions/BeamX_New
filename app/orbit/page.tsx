import Link from "next/link";
import { Cta } from "@/components/Cta";
import { Glyph } from "@/components/Glyph";
import { Icon } from "@/components/Icon";
import { Rebus } from "@/components/Rebus";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata(
  "BeamX Orbit",
  "BeamX Orbit connects your data, builds analytics that answer real business questions, and gives you a team and AI agents to act on them. Three packages, live in about 30 days.",
  "/orbit",
);

// The four practices of Layer 2. Each one answers one business question.
const PRACTICES = [
  {
    id: "customer",
    glyph: "users",
    name: "Customer analytics",
    question: "Which customers should we acquire, retain and invest in?",
    covers: ["Customer segmentation", "Lifetime value modelling", "Churn prediction", "Customer profitability", "Purchase behaviour"],
    methods: "RFM segmentation, managerial and statistical · hierarchical clustering · lifetime value via segment transition models · purchase probability × spend scoring",
  },
  {
    id: "marketing",
    glyph: "megaphone",
    name: "Marketing analytics",
    question: "Which marketing investments generate incremental profit?",
    covers: ["Marketing attribution", "Campaign effectiveness", "Marketing mix modelling", "Incrementality testing", "Acquisition cost (CAC)"],
    methods: "Expected-value targeting for campaigns · segment revenue tracking year on year · driver analysis with regression · audience sizing by expected revenue",
  },
  {
    id: "predictive",
    glyph: "trend",
    name: "Predictive analytics",
    question: "What is likely to happen next, and how should we prepare?",
    covers: ["Revenue forecasting", "Demand forecasting", "Sales propensity models", "Churn prediction", "Scenario modelling"],
    methods: "ARIMA and ARIMAX revenue forecasting with GDP and inflation · seasonal demand models · churn and attrition (logistic regression) · time-to-failure (survival models)",
  },
  {
    id: "profitability",
    glyph: "coins",
    name: "Profitability analytics",
    question: "Where is the business making money, and where is it losing it?",
    covers: ["Product profitability", "Pricing analytics", "Contribution margin", "Revenue leakage", "Operational performance"],
    methods: "Credit and risk scoring · priority ranking: probability × value · mixed-effects models across branches or regions · smoothing with bootstrap confidence bands",
  },
] as const;

export default function OrbitPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="container hero-split">
          <div className="hero-text">
            <span className="kicker">BeamX Orbit</span>
            <h1>From <Glyph name="layers" tilt={-6} word="data" /> to <Glyph name="target" tilt={5} word="decisions" /></h1>
            <p className="lede">Connect your data, get analytics that answer real business questions, and work with a team that helps you act on them.</p>
            <div className="actions">
              <a className="btn btn-primary" href={SITE.CALENDLY} target="_blank" rel="noopener">Book a discovery call</a>
              <a className="btn btn-secondary" href="#packages">See packages</a>
            </div>
            <p className="hero-note">Foundation, dashboards and alerts live in about 30 days</p>
          </div>
          <Rebus
            label="Your scattered data, plus our models, equals decisions your team acts on"
            pieces={[
              { note: "scattered data", art: <Icon name="layers" /> },
              { note: "tested models", tone: "navy", art: <Icon name="chart" /> },
              {
                note: "decisions, acted on",
                tone: "paper",
                art: (
                  <span className="rebus-list">
                    <span><b className="rank top">01</b>Call 38 loans at risk</span>
                    <span><b className="rank">02</b>Win back top customers</span>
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
            <h2><span className="quiet">Most growing businesses run on</span> scattered data <span className="quiet">and</span> manual <Glyph name="book" tilt={5} word="reports" /></h2>
          </div>
          <div className="steps steps-3">
            <div className="step"><span className="rank top">01</span><h4>No single source of truth</h4><p>Key data sits in core systems, CRMs, Excel files and inboxes. Every report starts with a hunt.</p></div>
            <div className="step"><span className="rank">02</span><h4>Manual, fragile reporting</h4><p>Analysts spend hours refreshing spreadsheets instead of finding insight. One broken link breaks the week.</p></div>
            <div className="step"><span className="rank">03</span><h4>Reactive operations</h4><p>Teams learn about problems (missed payments, drop-offs, stalled deals) long after they happen.</p></div>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="band">
            <h2>Three layers, <Glyph name="eye" tilt={-5} word="see," /> <Glyph name="fork" tilt={5} word="decide," /> <Glyph name="bolt" tilt={-4} word="act" /></h2>
            <p className="mb-0" style={{ maxWidth: "40rem" }}>Each layer stands on the one below it: data, then insight, then action. Start at Layer 1 and grow into the full stack.</p>
            <div className="pipeline">
              <div className="pipe"><span className="meta">Layer 1 · See</span><h4>Data infrastructure</h4><p>Every system in one governed cloud warehouse, refreshed automatically, with dashboards your team reads every day.</p></div>
              <div className="pipe-arrow"><Icon name="arrow" /></div>
              <div className="pipe"><span className="meta">Layer 2 · Decide</span><h4>Data and decision science</h4><p>Customer, marketing, predictive and profitability analytics, with designed experiments to prove what works.</p></div>
              <div className="pipe-arrow"><Icon name="arrow" /></div>
              <div className="pipe"><span className="meta">Layer 3 · Act</span><h4>Partnership and AI agents</h4><p>Strategy reviews and planning with leadership, plus AI agents that carry out routine actions.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="on-card" id="practices">
        <div className="container">
          <div className="section-head">
            <span className="kicker">Layer 2 · The BeamX data science suite</span>
            <h2>Four practices. <span className="quiet">Each answers one business</span> <Glyph name="target" tilt={-5} word="question" /></h2>
          </div>
          <div className="services">
            {PRACTICES.map((p) => (
              <div className="service" id={p.id} key={p.id}>
                <div>
                  <span className="mark-tile"><Glyph name={p.glyph} tilt={-4} /></span>
                  <h3>{p.name}</h3>
                  <p className="desc">{p.question}</p>
                </div>
                <div>
                  <ul className="checklist">
                    {p.covers.map((c) => <li key={c}>{c}</li>)}
                  </ul>
                  <p className="muted mt-16 mb-0" style={{ fontSize: "14px" }}><span className="meta">Methods</span> {p.methods}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="muted mt-32 mb-0">Built in R and Python. Every model is validated on held-out data before it informs a decision.</p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <h2>The methods, <Glyph name="code" tilt={5} word="applied" /></h2>
            <p>Selected projects. Client names are left out.</p>
          </div>
          <div className="steps">
            <div className="step"><span className="meta">Customer value</span><h4>Which customers are worth investing in?</h4><p>Segmented 18,417 customers by recency, frequency and spend, projected segment movement 10 years ahead, and scored each customer by purchase probability × expected spend.</p></div>
            <div className="step"><span className="meta">Revenue forecasting</span><h4>How will regional sales move with the economy?</h4><p>ARIMA and ARIMAX models of monthly regional sales with GDP and inflation as drivers, checked with autocorrelation diagnostics and residual tests.</p></div>
            <div className="step"><span className="meta">Attrition</span><h4>Who is likely to leave, and who matters most?</h4><p>Modelled the drivers of attrition with logistic regression, then ranked people by probability of leaving × performance to set retention priorities.</p></div>
            <div className="step"><span className="meta">Predictive maintenance</span><h4>Which equipment will fail next?</h4><p>Survival models estimated each machine&apos;s remaining lifetime and produced a prioritised list for maintenance before failure.</p></div>
          </div>
          <p className="mt-32 mb-0"><Link className="link" href="/work#projects">More on these projects <Icon name="arrow" /></Link></p>
        </div>
      </section>

      <section className="on-card">
        <div className="container split">
          <div>
            <span className="kicker">Layer 3 · Act</span>
            <h2>Big decisions made with your <Glyph name="users" tilt={-5} word="team." /> <span className="quiet">Routine actions run by</span> <Glyph name="spark" tilt={5} word="agents" /></h2>
            <p className="muted mb-0">Agents work within limits you set, with human approval on anything high-stakes.</p>
          </div>
          <div className="rows">
            <div className="row"><h4>People · Recommend and plan</h4><p>Prioritised recommendations, budgets, targets and growth plans built on your own data and models.</p></div>
            <div className="row"><h4>People · Review and partner</h4><p>Regular strategy reviews, executive presentations and working sessions with leadership.</p></div>
            <div className="row"><h4>Agents · Act on model outputs</h4><p>Retention offers to at-risk customers, repayment reminders by email or SMS, follow-ups on stalled deals.</p></div>
            <div className="row"><h4>Agents · Keep work moving</h4><p>Weekly performance summaries drafted, exceptions routed to the right person, reports kept current.</p></div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <h2>A modular <Glyph name="layers" tilt={-5} word="stack," /> <span className="quiet">chosen per client and budget</span></h2>
            <p>Live dashboards replace manual reports. Tools are examples: final choices depend on your systems, data residency needs and budget.</p>
          </div>
          <div className="steps steps-6">
            <div className="step"><span className="rank top">01</span><h4>Connect</h4><p>Core banking, CRM, ERP, Excel, SFTP, app and campaign data.</p><span className="meta note">Airbyte, Airflow</span></div>
            <div className="step"><span className="rank">02</span><h4>Store</h4><p>One cloud warehouse for every source.</p><span className="meta note">Snowflake, BigQuery, Databricks, PostgreSQL</span></div>
            <div className="step"><span className="rank">03</span><h4>Model</h4><p>Tested business logic in version control.</p><span className="meta note">dbt, GitHub</span></div>
            <div className="step"><span className="rank">04</span><h4>Decide</h4><p>Machine learning models and experiments.</p><span className="meta note">Python, Spark</span></div>
            <div className="step"><span className="rank">05</span><h4>See</h4><p>Dashboards, plus AI Q&amp;A on your numbers.</p><span className="meta note">Looker, Metabase, Power BI, Tableau</span></div>
            <div className="step"><span className="rank">06</span><h4>Act</h4><p>Alerts, plus AI agents that act on model triggers.</p><span className="meta note">Claude agents, Slack, Teams, Gmail</span></div>
          </div>
        </div>
      </section>

      <section className="on-card" id="packages">
        <div className="container">
          <div className="section-head">
            <h2>Three packages. <span className="quiet">Start where you</span> <Glyph name="pin" tilt={5} word="are" /></h2>
            <p>Setup fee, then a monthly fee. Tools are billed at cost.</p>
          </div>
          <div className="packages">
            <article className="card package">
              <div className="top-line"><span className="meta">~30 days</span></div>
              <h3>Orbit Launch</h3>
              <p className="for">For SMEs leaving Excel.</p>
              <div className="price"><strong><span className="figure">₦3.5M</span> setup</strong><span>then ₦500k a month</span></div>
              <ul className="checklist">
                <li>Up to 3 data sources connected</li>
                <li>5 core automated reports</li>
                <li>Basic email alerts</li>
                <li>Quarterly strategy review</li>
              </ul>
              <a className="btn btn-secondary" href={SITE.CALENDLY} target="_blank" rel="noopener">Talk about Launch</a>
            </article>
            <article className="card package featured">
              <div className="top-line"><span className="meta">~45 days</span></div>
              <h3>Orbit Core</h3>
              <p className="for">For growing firms, fintechs and microfinance banks.</p>
              <div className="price"><strong><span className="figure">₦8M</span> setup</strong><span>then ₦1.5M a month</span></div>
              <ul className="checklist">
                <li>Up to 8 data sources connected</li>
                <li>Dashboards for up to 4 teams</li>
                <li>2 of the 4 data science practices</li>
                <li>AI Q&amp;A, alerts and 1 AI agent</li>
                <li>Monthly strategy review</li>
              </ul>
              <a className="btn btn-primary" href={SITE.CALENDLY} target="_blank" rel="noopener">Talk about Core</a>
            </article>
            <article className="card package">
              <div className="top-line"><span className="meta">~60 days+</span></div>
              <h3>Orbit Command</h3>
              <p className="for">For banks and multi-unit businesses.</p>
              <div className="price"><strong>From <span className="figure">₦18M</span> setup</strong><span>then from ₦3.5M a month</span></div>
              <ul className="checklist">
                <li>Unlimited sources, custom connectors</li>
                <li>Company-wide reporting suite</li>
                <li>All 4 practices, plus experimentation</li>
                <li>A custom AI agent suite</li>
                <li>Embedded partnership: monthly reviews and planning</li>
              </ul>
              <a className="btn btn-secondary" href={SITE.CALENDLY} target="_blank" rel="noopener">Talk about Command</a>
            </article>
          </div>
          <div className="ledger mt-32">
            <Link className="ledger-row" href="/consulting/business-reporting">
              <span className="rank">00</span>
              <div><h3>Not ready for Orbit yet?</h3><p className="for">Business Reporting, from $597</p></div>
              <p>One live dashboard, a plain-English report every month and an AI agent on your numbers. A lighter way to start.</p>
              <span className="go"><Icon name="arrow" /></span>
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <h2>The same five <Glyph name="flag" tilt={-5} word="moves" /> <span className="quiet">for every client</span></h2>
            <p>Timeline shown for Orbit Launch. Layer 2 starts once the foundation holds enough clean history, typically a few months.</p>
          </div>
          <div className="steps steps-5">
            <div className="step"><span className="rank top">Week 0</span><h4>Data audit</h4><p>A <Link href={SITE.BEACON_URL}>Beacon</Link>-style review of your systems, reports and pain points, and a baseline of hours spent on reporting.</p></div>
            <div className="step"><span className="rank">Weeks 1–2</span><h4>Connect</h4><p>Pipelines from your priority sources into the warehouse.</p></div>
            <div className="step"><span className="rank">Week 3</span><h4>Model</h4><p>Clean, tested data models for your key metrics.</p></div>
            <div className="step"><span className="rank">Week 4</span><h4>Launch</h4><p>Dashboards, AI Q&amp;A and alerts go live, and we train your team.</p></div>
            <div className="step"><span className="rank">Ongoing</span><h4>Run and improve</h4><p>Monitoring, new analysis and regular strategy reviews with leadership.</p></div>
          </div>
        </div>
      </section>

      <section className="on-card">
        <div className="container">
          <div className="section-head">
            <h2>Every client gets a before-and-after <Glyph name="trophy" tilt={5} word="scorecard" /></h2>
            <p>Baselined in week 0, measured at day 90, and reviewed with your leadership team.</p>
          </div>
          <div className="reasons">
            <div className="reason"><span className="meta">Time</span><h4>Hours on reporting</h4><p>Staff hours per week spent building and refreshing reports.</p></div>
            <div className="reason"><span className="meta">Speed</span><h4>Report turnaround</h4><p>Time from data landing to a decision-ready report.</p></div>
            <div className="reason"><span className="meta">Visibility</span><h4>Time to detect</h4><p>How fast your team learns about a critical issue.</p></div>
            <div className="reason"><span className="meta">Cost</span><h4>Cost avoided</h4><p>Staff time and tools saved, converted to naira or dollars.</p></div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <h2>Built for businesses <Glyph name="building" tilt={-5} word="like yours" /></h2>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th scope="col">Who</th><th scope="col">Typical pain</th><th scope="col">What Orbit does</th></tr></thead>
              <tbody>
                <tr><td><strong>Banks and microfinance banks</strong></td><td>Loan and collections data spread across systems</td><td>A daily portfolio view and early warnings on missed repayments</td></tr>
                <tr><td><strong>Fintechs and lenders</strong></td><td>Ops teams react late to drop-offs and failures</td><td>Funnel and transaction monitoring with instant alerts</td></tr>
                <tr><td><strong>Retail and e-commerce</strong></td><td>Sales, stock and campaign data never meet</td><td>One view of sales, inventory and marketing ROI</td></tr>
                <tr><td><strong>Logistics</strong></td><td>Delivery and cost data stuck in spreadsheets</td><td>On-time delivery, route cost and exception alerts</td></tr>
                <tr><td><strong>Professional bodies</strong></td><td>Member and payment records hard to report on</td><td>Membership, dues and engagement dashboards</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="on-card">
        <div className="container">
          <div className="section-head">
            <h2>Getting started takes four <Glyph name="bolt" tilt={-5} word="steps" /></h2>
          </div>
          <div className="steps">
            <div className="step"><span className="rank top">01</span><h4>Discovery call</h4><p>A short conversation about your priorities, systems and reporting pain.</p><span className="meta note">Free, 30 minutes</span></div>
            <div className="step"><span className="rank">02</span><h4>Data audit</h4><p>We map your data sources and baseline the hours spent on reporting.</p></div>
            <div className="step"><span className="rank">03</span><h4>Proposal</h4><p>The right package, scope and timeline for your business.</p></div>
            <div className="step"><span className="rank">04</span><h4>Go live</h4><p>Your foundation, dashboards and alerts, live in about 30 days.</p></div>
          </div>
        </div>
      </section>

      <section>
        <div className="container narrow">
          <div className="section-head">
            <h2>Good to know</h2>
          </div>
          <div className="faq">
            <details><summary>Do we need a data team to use Orbit?</summary><p>No. We set up and run the pipelines, warehouse and models, and train your team on the dashboards. Everything comes in plain English.</p></details>
            <details><summary>Which tools will you use?</summary><p>The ones that fit your systems, data residency needs and budget. The names above are examples. Tools are billed at cost, on top of the package fee.</p></details>
            <details><summary>When does the data science start?</summary><p>Once the foundation holds enough clean history to model on, typically a few months after launch. Orbit Launch doesn&apos;t include Layer 2; Core and Command do.</p></details>
            <details><summary>What can the AI agents do on their own?</summary><p>Only what you allow. Agents work within limits you set, and anything high-stakes waits for a person to approve it.</p></details>
            <details><summary>Can we start small and grow?</summary><p>Yes. You can start at Layer 1 with Orbit Launch and grow into the full stack as the foundation proves itself.</p></details>
            <details><summary>Is our data safe with you?</summary><p>Yes. We sign an NDA before any engagement, keep your data confidential and never share it with third parties. See our <Link href="/privacy-policy">privacy policy</Link>.</p></details>
          </div>
        </div>
      </section>

      <Cta />
    </main>
  );
}
