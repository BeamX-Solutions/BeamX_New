import { Cta } from "@/components/Cta";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata(
  "US Expansion",
  "BeamX US Expansion helps Nigerian and African businesses set up in the US, stay compliant and find their first US customers, with one partner in both markets. Launching 1 December 2026.",
);

export default function UsExpansionPage() {
  return (
    <main id="main">
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="kicker">US Expansion, launching 1 December 2026</span>
            <h1 style={{ fontSize: "clamp(36px,4.6vw,56px)", maxWidth: "16ch" }}>Set up in the US, stay compliant and win US customers</h1>
            <p className="lede">For Nigerian and African businesses, with one partner that operates in both markets. We're going through our own Delaware incorporation, and we built this service from that experience.</p>
            <div className="actions">
              <a className="btn btn-primary" href={SITE.CALENDLY} target="_blank" rel="noopener">Book a free call</a>
              <a className="btn btn-secondary" href="#packages">See packages</a>
            </div>
          </div>

          {/* Moment: the compliance calendar every client gets. Dates are Delaware and federal deadlines for calendar-year companies. */}
          <div className="calendar" role="img" aria-label="Example compliance calendar: Delaware annual report and franchise tax due 1 March for corporations, federal income tax return due 15 April for calendar-year C corporations, Delaware annual tax due 1 June for LLCs.">
            <div aria-hidden="true">
              <div className="cal-head">
                <h3>Compliance calendar</h3>
                <span className="meta">2027</span>
              </div>
              <div className="cal-month">
                <h4>March</h4>
                <div className="cal-grid">
                  <span className="dow">M</span><span className="dow">T</span><span className="dow">W</span><span className="dow">T</span><span className="dow">F</span><span className="dow">S</span><span className="dow">S</span>
                  <span className="due">1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span>
                  <span>8</span><span>9</span><span>10</span><span>11</span><span>12</span><span>13</span><span>14</span>
                  <span>15</span><span>16</span><span>17</span><span>18</span><span>19</span><span>20</span><span>21</span>
                </div>
              </div>
              <ol className="cal-list">
                <li><span className="rank top">01 Mar</span><span>Delaware annual report and franchise tax<small>Corporations</small></span></li>
                <li><span className="rank">15 Apr</span><span>Federal income tax return<small>Calendar-year C corporations</small></span></li>
                <li><span className="rank">01 Jun</span><span>Delaware annual tax<small>LLCs</small></span></li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="on-card">
        <div className="container">
          <div className="section-head">
            <span className="kicker">What we do</span>
            <h2>From formation to first customers</h2>
          </div>
          <div className="method">
            <div className="method-step">
              <span className="rank">01</span>
              <h3>Set up</h3>
              <ul className="checklist">
                <li>Choosing the right structure, LLC or C Corporation</li>
                <li>Delaware company formation and EIN application</li>
                <li>Registered agent and US business address, through our partners</li>
                <li>Guidance on opening a US business bank account</li>
              </ul>
            </div>
            <div className="method-step">
              <span className="rank">02</span>
              <h3>Stay compliant</h3>
              <ul className="checklist">
                <li>A compliance calendar built for your company</li>
                <li>Delaware annual report and franchise tax reminders and filing support</li>
                <li>Federal and state reporting reminders</li>
                <li>Introductions to vetted US accountants and attorneys</li>
              </ul>
            </div>
            <div className="method-step">
              <span className="rank">03</span>
              <h3>Grow in the US</h3>
              <ul className="checklist">
                <li>US market research and competitor analysis</li>
                <li>Go-to-market plan, website and lead capture</li>
                <li>Marketing campaigns and analytics, reported weekly</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="packages">
        <div className="container">
          <div className="section-head">
            <span className="kicker">Packages</span>
            <h2>Launch, land, grow</h2>
            <p>Each package builds on the last. Start with what you need now and add more when you're ready.</p>
          </div>
          {/* TODO: add prices here if the team decides to publish them. */}
          <div className="packages">
            <div className="card package">
              <div className="top-line"><span className="rank">01</span></div>
              <h3>Launch</h3>
              <p className="for">For founders who need a US entity</p>
              <div className="price"><strong>Pricing on request</strong><span>Quoted after your free call</span></div>
              <p className="incl">Includes</p>
              <ul className="checklist">
                <li>Delaware formation</li>
                <li>EIN application</li>
                <li>Registered agent</li>
                <li>US business address</li>
                <li>Compliance calendar</li>
              </ul>
              <a className="btn btn-secondary" href={SITE.CALENDLY} target="_blank" rel="noopener">Start with Launch</a>
            </div>
            <div className="card package featured">
              <div className="top-line"><span className="rank">02</span><span className="meta">Most complete setup</span></div>
              <h3>Land</h3>
              <p className="for">For businesses ready to operate in the US</p>
              <div className="price"><strong>Pricing on request</strong><span>Quoted after your free call</span></div>
              <p className="incl">Everything in Launch, plus</p>
              <ul className="checklist">
                <li>US bank account guidance</li>
                <li>Year-one compliance filings</li>
                <li>Bookkeeping setup</li>
              </ul>
              <a className="btn btn-primary" href={SITE.CALENDLY} target="_blank" rel="noopener">Start with Land</a>
            </div>
            <div className="card package">
              <div className="top-line"><span className="rank">03</span></div>
              <h3>Grow</h3>
              <p className="for">For businesses that want US customers</p>
              <div className="price"><strong>Pricing on request</strong><span>Includes a 90-day campaign</span></div>
              <p className="incl">Everything in Land, plus</p>
              <ul className="checklist">
                <li>US market research</li>
                <li>Go-to-market plan</li>
                <li>Website and lead capture</li>
                <li>A 90-day marketing campaign, reported weekly</li>
              </ul>
              <a className="btn btn-secondary" href={SITE.CALENDLY} target="_blank" rel="noopener">Start with Grow</a>
            </div>
          </div>
          <p className="notice">BeamX Solutions is a business consulting firm, not a law firm or accounting firm, and does not provide legal or tax advice. Where that advice is needed, we refer clients to licensed professionals.</p>
        </div>
      </section>

      <section className="on-card">
        <div className="container split">
          <div>
            <span className="kicker">Why BeamX</span>
            <h2>We know both sides of the move</h2>
            <p className="lede">Rooted in Lagos and operating in the US, we understand where you're coming from and where you're going, and we stay with you after the paperwork is done.</p>
          </div>
          <div className="faq">
            <details><summary>Who is this for?</summary><p>Nigerian and African businesses that want a US entity, want to operate in the US, or want to win US customers.</p></details>
            <details><summary>LLC or C Corporation, which should I choose?</summary><p>It depends on your plans for investors, ownership and tax. We walk you through the trade-offs and connect you with a licensed US accountant or attorney for formal advice.</p></details>
            <details><summary>What happens after year one?</summary><p>Your compliance calendar keeps running, with reminders and filing support for Delaware annual reports and franchise tax, plus federal and state reporting.</p></details>
          </div>
        </div>
      </section>

      <Cta />
    </main>
  );
}
