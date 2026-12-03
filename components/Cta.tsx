import Link from "next/link";
import { Glyph } from "@/components/Glyph";
import { SITE } from "@/lib/site";

export function Cta() {
  return (
    <section className="cta-band">
      <div className="container">
        <div className="cta-inner">
          <div>
            <h2>Tell us where you are <Glyph name="pin" tilt={-6} /> and where you want to <Glyph name="flag" tilt={6} word="be" /></h2>
            <p>Start with a free 30-minute call. We&apos;ll learn your goals, numbers and constraints, and tell you honestly where we&apos;d start.</p>
          </div>
          <div className="actions">
            <a className="btn btn-light" href={SITE.CALENDLY} target="_blank" rel="noopener">Book a free call</a>
            <Link className="btn btn-ghost-light" href="/contact">Send a message</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
