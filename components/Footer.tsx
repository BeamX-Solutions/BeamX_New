import Link from "next/link";
import { FooterNewsletter } from "@/components/FooterNewsletter";
import { Glyph } from "@/components/Glyph";
import { Year } from "@/components/Year";
import { SITE } from "@/lib/site";

const SOCIAL = [
  { label: "LinkedIn", href: SITE.LINKEDIN },
  { label: "Instagram", href: SITE.INSTAGRAM },
  { label: "Facebook", href: SITE.FACEBOOK },
  { label: "X", href: SITE.X },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="signoff" data-reveal aria-hidden="true">
          Every <Glyph name="target" tilt={-6} word="move" /> <span className="quiet">counts</span>
        </p>
        <div className="footer-grid">
          <div>
            <img className="footer-logo" src="/assets/logo-colour.png" alt="BeamX Solutions" width={260} height={118} loading="lazy" />
            <p>From data to decisions: we connect your data, find what it means and help you act on it. Founded in Lagos in 2023, operating in Nigeria and the United States.</p>
            <FooterNewsletter />
          </div>
          <div>
            <h4>What we do</h4>
            <ul>
              <li><Link href="/orbit">BeamX Orbit</Link></li>
              <li><Link href="/consulting">Consulting</Link></li>
              <li><Link href="/consulting/business-reporting">Business Reporting</Link></li>
              <li><Link href="/consulting/marketing-plan-workshop">Marketing Plan Workshop</Link></li>
              <li><Link href="/platform">GDI Platform</Link></li>
              <li><Link href="/platform/beacon">Beacon</Link></li>
              <li><Link href="/foundation">BeamX Foundation</Link></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/work">Our work</Link></li>
              <li><Link href="/whitepaper">White paper</Link></li>
              <li><a href={SITE.BLOG}>Blog</a></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Get in touch</h4>
            <ul>
              <li><a href={`mailto:${SITE.EMAIL}`}>{SITE.EMAIL}</a></li>
              <li><a href={`tel:${SITE.PHONE_LINK}`}>{SITE.PHONE}</a></li>
              <li><a href={SITE.CALENDLY} target="_blank" rel="noopener">Book a free call</a></li>
            </ul>
            <h4 className="mt-32">Follow</h4>
            <ul className="footer-social">
              {SOCIAL.map((s) => (
                <li key={s.label}><a href={s.href} target="_blank" rel="noopener">{s.label}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© <Year built={new Date().getFullYear()} /> BeamX Solutions Ltd. Lagos, Nigeria · Delaware, USA.</span>
          <Link href="/privacy-policy">Privacy policy</Link>
        </div>
      </div>
    </footer>
  );
}
