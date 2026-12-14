import Link from "next/link";
import { BeaconAssessment } from "@/components/BeaconAssessment";
import { Glyph } from "@/components/Glyph";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Beacon assessment",
  "Take the free Beacon business health check: 20 questions, five scores, and an advisory with your next steps in order.",
  "/platform/beacon/assessment",
);

export default function BeaconAssessmentPage() {
  return (
    <main id="main">
      <section className="page-hero page-hero-short">
        <div className="container">
          <div className="hero-text">
            <span className="kicker"><Link href="/platform/beacon">Beacon</Link> · Free assessment</span>
            <h1>Check your <Glyph name="compass" tilt={-6} word="business" /></h1>
            <p className="lede">Seven short steps. Your report appears at the end, and we email you a copy.</p>
          </div>
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <BeaconAssessment variant="free" />
        </div>
      </section>
    </main>
  );
}
