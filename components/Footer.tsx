import Link from "next/link";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <img className="footer-logo" src="/assets/logo-colour.png" alt="BeamX Solutions" width={260} height={118} loading="lazy" />
            <p className="footer-tagline">Every move counts</p>
            <p>Business consulting and decision intelligence. Founded in Lagos in 2023, operating in Nigeria and the United States.</p>
          </div>
          <div>
            <h4>What we do</h4>
            <ul>
              <li><Link href="/consulting">Consulting</Link></li>
              <li><Link href="/platform">GDI Platform</Link></li>
              <li><Link href="/us-expansion">US Expansion</Link></li>
              <li><Link href="/foundation">BeamX Foundation</Link></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/work">Our work</Link></li>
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
              <li><a href={SITE.INSTAGRAM} target="_blank" rel="noopener">Instagram</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          {/* Static export: the year is fixed at build time. Rebuild yearly or it stays put. */}
          <span>© {new Date().getFullYear()} BeamX Solutions Ltd. Lagos, Nigeria · Delaware, USA.</span>
          <span>BeamX is a business consulting firm, not a law or accounting firm.</span>
        </div>
      </div>
    </footer>
  );
}
