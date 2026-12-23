import Link from "next/link";
import { Cta } from "@/components/Cta";
import { Glyph } from "@/components/Glyph";
import { Icon } from "@/components/Icon";
import { Rebus } from "@/components/Rebus";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata(
  "Marketing Plan Workshop",
  "A 60-minute live session on Zoom where we build a structured marketing plan for your business with you, powered by BeamX Luna. ₦100,000.",
  "/consulting/marketing-plan-workshop",
);

// TODO: the old site's "Book a session" button had no link. This sends people to
// Calendly; swap in a Paystack (or Calendly paid event) link to take payment up front.
const BOOKING_URL = SITE.CALENDLY;

export default function WorkshopPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="container hero-split">
          <div className="hero-text">
            <span className="kicker"><Link href="/consulting#marketing">Consulting</Link> · Marketing and growth</span>
            <h1>A marketing plan, <Glyph name="megaphone" tilt={-6} word="built live" /> <span className="quiet">in 60 minutes</span></h1>
            <p className="lede">You know your product and your customers. What&apos;s usually missing is a structured plan that ties it together. In one session on Zoom, we build it with you.</p>
            <div className="actions">
              <a className="btn btn-primary" href={BOOKING_URL} target="_blank" rel="noopener">Book a session</a>
              <a className="btn btn-secondary" href="#how">How it works</a>
            </div>
            <p className="hero-note">₦100,000 · 8 sessions a month</p>
          </div>
          <Rebus
            label="Your business, plus one hour with us, equals a marketing plan you own"
            pieces={[
              { note: "your business", art: <Icon name="building" /> },
              { note: "one hour, live", tone: "navy", art: <Icon name="mic" /> },
              {
                note: "a plan you own",
                tone: "paper",
                art: (
                  <span className="rebus-list">
                    <span><b className="rank top">01</b>Who you sell to</span>
                    <span><b className="rank">02</b>Where to find them</span>
                  </span>
                ),
              },
            ]}
          />
        </div>
      </section>

      <section className="section-tight">
        <div className="container split">
          <div>
            <h2>What you <Glyph name="flag" tilt={5} word="walk away with" /></h2>
            <p className="lede">Your own BeamX Luna marketing plan, delivered as a document you keep and can start using the moment we finish.</p>
          </div>
          <div className="rows">
            <div className="row"><h4>Target market</h4><p>Exactly who you sell to, and what they care about.</p></div>
            <div className="row"><h4>Message</h4><p>What you say to them, and why they should pick you.</p></div>
            <div className="row"><h4>Channels</h4><p>Where to reach them, chosen for your budget.</p></div>
            <div className="row"><h4>Leads and conversion</h4><p>How you&apos;ll generate leads and turn them into customers.</p></div>
            <div className="row"><h4>Retention</h4><p>How you&apos;ll keep customers coming back and referring others.</p></div>
          </div>
        </div>
      </section>

      <section className="on-card">
        <div className="container">
          <div className="section-head">
            <h2>This is for you <Glyph name="target" tilt={-5} word="if" /></h2>
          </div>
          <div className="reasons">
            <div className="reason"><h4>You market by instinct</h4><p>And you know it&apos;s time to do it properly.</p></div>
            <div className="reason"><h4>You can&apos;t see what works</h4><p>You&apos;re spending on marketing but can&apos;t tell which part pays.</p></div>
            <div className="reason"><h4>Generic advice doesn&apos;t fit</h4><p>You want a strategy built for your business, not copied from someone else&apos;s.</p></div>
            <div className="reason"><h4>You want to act this month</h4><p>Not after a three-month engagement.</p></div>
          </div>
        </div>
      </section>

      <section id="how">
        <div className="container">
          <div className="section-head">
            <h2>Four steps, <Glyph name="calendar" tilt={5} word="one hour" /> <span className="quiet">of your time</span></h2>
          </div>
          <div className="steps">
            <div className="step"><span className="rank top">01</span><h4>Book your session</h4><p>Pick one of this month&apos;s 8 spots.</p></div>
            <div className="step"><span className="rank">02</span><h4>Tell us about the business</h4><p>A short form before the session, so we start at full speed.</p></div>
            <div className="step"><span className="rank">03</span><h4>Build it on Zoom</h4><p>We build your plan together, live, in 60 minutes.</p></div>
            <div className="step"><span className="rank">04</span><h4>Leave with your plan</h4><p>A document you own and can use straight away.</p></div>
          </div>
        </div>
      </section>

      <section className="on-card">
        <div className="container founder">
          <img src="/assets/obinna-headshot.jpg" alt="Obinna Nweke, Founder and CEO of BeamX Solutions" width="346" height="460" loading="lazy" />
          <div>
            <span className="kicker">Your strategist</span>
            <blockquote>A strategist who has done this at the highest level, focused on your business</blockquote>
            <p className="who"><strong>Obinna Nweke</strong>, Founder and CEO. He brings about ten years of experience across marketing, analytics, and finance, working with global consumer brands and with banks and businesses across Africa. Formerly Decision Scientist at The Marketing Store Worldwide, supporting campaigns for McDonald&apos;s, T-Mobile and Samsung, and CMO of Buildzone Housing Solutions.</p>
          </div>
        </div>
      </section>

      <section>
        <div className="container narrow">
          <article className="card package package-solo">
            <div className="top-line"><span className="meta">Marketing Plan Workshop</span><span className="meta">8 sessions a month</span></div>
            <h3>One session, one plan</h3>
            <div className="price"><strong><span className="figure">₦100,000</span> <s className="was">₦250,000</s></strong><span>60 minutes on Zoom, plus your written plan</span></div>
            <ul className="checklist">
              <li>Pre-session questions so we start at full speed</li>
              <li>Your plan built live with you</li>
              <li>A BeamX Luna marketing plan document you keep</li>
            </ul>
            <a className="btn btn-primary" href={BOOKING_URL} target="_blank" rel="noopener">Book a session</a>
          </article>
        </div>
      </section>

      <Cta />
    </main>
  );
}
