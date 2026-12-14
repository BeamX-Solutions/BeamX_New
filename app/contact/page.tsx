import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";
import { Glyph } from "@/components/Glyph";
import { Rebus } from "@/components/Rebus";

export const metadata = pageMetadata(
  "Contact",
  "Book a free 30-minute call with BeamX Solutions, or send us a message. Offices in Lagos, Nigeria and Delaware, USA.",
  "/contact",
);

export default function ContactPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="container hero-split">
          <div className="hero-text">
            <h1>Tell us where you are <Glyph name="pin" tilt={-6} /> <span className="quiet">and where you want to</span> <Glyph name="flag" tilt={6} word="be" /></h1>
            <p className="lede">The fastest way to start is a free 30-minute call. Prefer to write? Send a message and we'll get back to you.</p>
          </div>
          <Rebus
            row
            label="Where you are, plus a free call, gets you closer to where you want to be"
            pieces={[
              { note: "you, today", art: <Icon name="pin" /> },
              { note: "a free call", tone: "paper", art: <Icon name="phone" /> },
              { note: "a first step", tone: "hot", art: <Icon name="flag" /> },
            ]}
          />
        </div>
      </section>

      <section>
        <div className="container split">
          <div className="card" style={{ padding: "32px" }}>
            <h3>Send a message</h3>
            <ContactForm />
          </div>

          <div>
            <h3>Book a free call</h3>
            <p className="muted">30 minutes to learn your goals, numbers and constraints. No obligation.</p>
            <a className="btn btn-secondary" href={SITE.CALENDLY} target="_blank" rel="noopener">Pick a time</a>
            <ul className="contact-list mt-32">
              <li><Icon name="mail" /><div><strong>Email</strong><a href={`mailto:${SITE.EMAIL}`}>{SITE.EMAIL}</a></div></li>
              <li><Icon name="phone" /><div><strong>Phone</strong><a href={`tel:${SITE.PHONE_LINK}`}>{SITE.PHONE}</a></div></li>
              <li><Icon name="whatsapp" /><div><strong>WhatsApp</strong><a href={SITE.WHATSAPP} target="_blank" rel="noopener">Message us on WhatsApp</a></div></li>
              <li><Icon name="calendar" /><div><strong>Office hours</strong><span>{SITE.HOURS}</span></div></li>
              <li><Icon name="pin" /><div><strong>Lagos, Nigeria</strong><span>{SITE.ADDRESS_LAGOS}</span></div></li>
              {/* TODO: add Delaware address once confirmed. */}
              <li><Icon name="globe" /><div><strong>Delaware, USA</strong><span>US office address coming soon</span></div></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="on-card">
        <div className="container narrow">
          <div className="section-head">
            <h2>Before you <Glyph name="mail" tilt={-5} word="write" /></h2>
          </div>
          <div className="faq">
            <details><summary>Which industries do you work with?</summary><p>Mostly hospitality and restaurants, transport and logistics, professional associations, creative studios, retail and e-commerce, and startups. The method works anywhere money comes in and decisions have to be made.</p></details>
            <details><summary>How long does a typical project take?</summary><p>It depends on the scope. A business review or workshop takes 2 to 4 weeks; a platform build or a retained partnership runs for months. You get a timeline after the first call.</p></details>
            <details><summary>Do you stay on after the work is delivered?</summary><p>Yes, that&apos;s the point. We track results, share weekly updates and monthly reports, and adjust. Support, training and retained teams are all options.</p></details>
            <details><summary>How do you handle our data?</summary><p>We sign an NDA before any engagement and follow the Nigeria Data Protection Act and GDPR where they apply. See our <Link href="/privacy-policy">privacy policy</Link>.</p></details>
            <details><summary>Can you work with our existing systems?</summary><p>Yes. We build around the tools you already use wherever we can.</p></details>
            <details><summary>What makes BeamX different?</summary><p>Most firms either advise or sell you a tool. We review your business, hand each next step to the team that can build it, then track what happens and improve it. <Link href="/consulting">See how consulting works</Link>.</p></details>
          </div>
        </div>
      </section>
    </main>
  );
}
