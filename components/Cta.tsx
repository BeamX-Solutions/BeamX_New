import Link from "next/link";
import { SITE } from "@/lib/site";

export function Cta() {
  return (
    <section className="cta-band">
      <div className="container">
        <div className="cta-inner">
          <div>
            <span className="kicker">Every move counts</span>
            <h2>Tell us where you are and where you want to be</h2>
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
