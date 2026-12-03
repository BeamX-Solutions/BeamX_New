import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";
import { Glyph } from "@/components/Glyph";
import { Rebus } from "@/components/Rebus";

export const metadata = pageMetadata(
  "Contact",
  "Book a free 30-minute call with BeamX Solutions, or send us a message. Offices in Lagos, Nigeria and Delaware, USA.",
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
              <li><Icon name="phone" /><div><strong>Phone and WhatsApp</strong><a href={`tel:${SITE.PHONE_LINK}`}>{SITE.PHONE}</a></div></li>
              <li><Icon name="pin" /><div><strong>Lagos, Nigeria</strong><span>{SITE.ADDRESS_LAGOS}</span></div></li>
              {/* TODO: add Delaware address once confirmed. */}
              <li><Icon name="globe" /><div><strong>Delaware, USA</strong><span>US office address coming soon</span></div></li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
