import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata(
  "Contact",
  "Book a free 30-minute call with BeamX Solutions, or send us a message. Offices in Lagos, Nigeria and Delaware, USA.",
);

export default function ContactPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="container">
          <span className="kicker">Contact</span>
          <h1>Tell us where you are and where you want to be</h1>
          <p className="lede">The fastest way to start is a free 30-minute call. Prefer to write? Send a message and we'll get back to you.</p>
        </div>
      </section>

      <section style={{ paddingTop: "0" }}>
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
