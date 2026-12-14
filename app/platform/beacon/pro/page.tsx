import Link from "next/link";
import { BeaconAssessment } from "@/components/BeaconAssessment";
import { Glyph } from "@/components/Glyph";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Beacon Pro assessment",
  "Beacon Pro: the five-area business health check with a deeper advisory, written live for your business, industry and challenges.",
  "/platform/beacon/pro",
);

export default function BeaconProPage() {
  return (
    <main id="main">
      <section className="page-hero page-hero-short">
        <div className="container">
          <div className="hero-text">
            <span className="kicker"><Link href="/platform/beacon">Beacon</Link> · Pro</span>
            <h1>Go <Glyph name="layers" tilt={6} word="deeper" /> <span className="quiet">with Beacon Pro</span></h1>
            <p className="lede">The same five-area health check, with an advisory written live for your exact business, industry and challenges. You&apos;ll watch it arrive.</p>
          </div>
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <BeaconAssessment variant="pro" />
        </div>
      </section>
    </main>
  );
}
