import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata(
  "Privacy policy",
  "How BeamX Solutions collects, uses and protects your personal information when you use our website, tools and services.",
  "/privacy-policy",
);

// TODO: have a lawyer review this before launch (NDPA 2023 and GDPR wording).
const UPDATED = "14 December 2026";

const SERVICES: [string, string][] = [
  ["Netlify", "Hosts this website and runs the code behind our forms."],
  ["Resend", "Sends our emails and keeps our newsletter list."],
  ["Supabase", "Holds newsletter sign-ups until you confirm them."],
  ["Cloudflare Turnstile", "Checks that forms are filled in by people, not bots."],
  ["Render", "Runs the Beacon assessments and the loan model demo."],
  ["Google Tag Manager and Google Analytics", "Measure how the site is used."],
  ["Meta Pixel", "Measures our Facebook and Instagram advertising."],
  ["Mailchimp", "Measures our email marketing."],
  ["OneSignal", "Sends browser notifications, only if you allow them."],
  ["Zoho SalesIQ", "Runs the live chat window."],
  ["Calendly", "Books calls with our team."],
  ["Paystack", "Takes payment for paid services. We never see your card details."],
];

export default function PrivacyPolicyPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="container">
          <div className="hero-text">
            <h1>Privacy policy</h1>
            <p className="lede">What we collect when you use this site and our tools, why we collect it, and the choices you have.</p>
            <p className="meta mt-16">Last updated {UPDATED}</p>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container narrow prose">
          <h2>Who we are</h2>
          <p>This policy covers beamxsolutions.com and the tools on it, run by BeamX Solutions Ltd, 97 Adeola Odeku Street, 2nd Floor, Union Bank Building, Victoria Island, Lagos, Nigeria. Questions go to <a href={`mailto:${SITE.EMAIL}`}>{SITE.EMAIL}</a>.</p>

          <h2>1. What we collect</h2>
          <ul className="checklist">
            <li><strong>What you send us.</strong> Your name, email, phone number, company and message when you use the contact form, book a call or sign up for updates.</li>
            <li><strong>What you tell our tools.</strong> Your answers to a Beacon assessment or the loan model demo, and the email you ask us to send results to.</li>
            <li><strong>How you use the site.</strong> Pages visited, links clicked, device and browser type, and an approximate location, collected through cookies and similar technologies.</li>
          </ul>

          <h2>2. How we use it</h2>
          <ul className="checklist">
            <li>To reply to you and provide the services you ask for.</li>
            <li>To produce your assessment report and email it to you.</li>
            <li>To send updates you signed up for. Every email has an unsubscribe link.</li>
            <li>To understand how the site is used and improve it, and to measure our advertising.</li>
            <li>To keep forms free of spam and the site secure.</li>
          </ul>
          <p>Our legal bases are your consent (newsletter, browser notifications, marketing cookies), the steps needed to answer you or provide a service, and our legitimate interest in running and securing the site.</p>

          <h2>3. Who we share it with</h2>
          <p>We don&apos;t sell your personal information. We use these services to run the site, and they process data for us under their own terms:</p>
          <div className="table-wrap mt-16">
            <table>
              <thead><tr><th scope="col">Service</th><th scope="col">What it does for us</th></tr></thead>
              <tbody>
                {SERVICES.map(([name, what]) => (
                  <tr key={name}><td><strong>{name}</strong></td><td>{what}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-16">We may also disclose information when the law requires it, or to protect our rights or someone&apos;s safety.</p>

          <h2>4. Cookies</h2>
          <p>We use cookies to remember choices (for example, that you closed the newsletter popup) and, through the analytics and advertising services above, to measure visits. You can block or delete cookies in your browser settings; the site still works without them.</p>

          <h2>5. How long we keep it</h2>
          <p>Contact messages are kept as long as we need them to deal with your enquiry and any work that follows. Newsletter details are kept until you unsubscribe; unconfirmed sign-ups expire after 24 hours. Analytics data is kept for the periods set by each service.</p>

          <h2>6. Keeping it safe</h2>
          <p>The site is served only over HTTPS, and access to the services above is limited to the people who need it. No online system is completely secure, so please don&apos;t send us sensitive information, such as passwords or card numbers, through forms or email.</p>

          <h2>7. Your rights</h2>
          <p>Under the Nigeria Data Protection Act 2023, and the GDPR where it applies, you can ask to see, correct, delete or move your data, object to or limit how we use it, and withdraw consent at any time. Email <a href={`mailto:${SITE.EMAIL}`}>{SITE.EMAIL}</a> and we&apos;ll respond within the time the law requires. You can also complain to the Nigeria Data Protection Commission or your local regulator.</p>

          <h2>8. International transfers</h2>
          <p>Some of the services above store data outside Nigeria, including in the United States and the European Union. Where they do, we rely on the safeguards those services provide for cross-border transfers.</p>

          <h2>9. Changes</h2>
          <p>We&apos;ll post any changes on this page and update the date at the top.</p>

          <p className="notice">Questions about this policy? Email <a href={`mailto:${SITE.EMAIL}`}>{SITE.EMAIL}</a> or use the <Link href="/contact">contact form</Link>.</p>
        </div>
      </section>
    </main>
  );
}
