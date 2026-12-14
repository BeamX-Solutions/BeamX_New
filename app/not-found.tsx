import type { Metadata } from "next";
import Link from "next/link";
import { Glyph } from "@/components/Glyph";
import { Icon } from "@/components/Icon";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Page not found | BeamX Solutions" },
  robots: { index: false },
};

const PLACES = [
  { href: "/consulting", label: "Consulting", desc: "We review your business, then build what it needs." },
  { href: "/platform", label: "GDI Platform", desc: "Beacon, Luna and Stellar: your next steps from software." },
  { href: "/work", label: "Our work", desc: "Campaigns, platforms and structure we built and ran." },
  { href: "/contact", label: "Contact", desc: "Tell us where you are and where you want to be." },
];

export default function NotFound() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="container">
          <div className="hero-text">
            <span className="meta">404</span>
            <h1>This page has <Glyph name="compass" tilt={-6} word="moved" /> <span className="quiet">or never existed</span></h1>
            <p className="lede">The site was rebuilt recently, so an old link may have brought you here. These are the places most people are looking for.</p>
            <div className="actions">
              <Link className="btn btn-primary" href="/">Go to the home page</Link>
              <a className="btn btn-secondary" href={SITE.CALENDLY} target="_blank" rel="noopener">Book a free call</a>
            </div>
          </div>
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <div className="ledger">
            {PLACES.map((p, i) => (
              <Link key={p.href} className="ledger-row" href={p.href}>
                <span className={`rank${i === 0 ? " top" : ""}`}>{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.label}</h3>
                <p>{p.desc}</p>
                <span className="go"><Icon name="arrow" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
