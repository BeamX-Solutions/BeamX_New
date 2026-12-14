import { Cta } from "@/components/Cta";
import { Glyph } from "@/components/Glyph";
import { WhitepaperGate } from "@/components/WhitepaperGate";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "White paper: Blending Instinct with Intelligence",
  "Download the BeamX white paper on how AI-powered tools are reshaping SME growth in African markets: the market, the technology, the products and the roadmap.",
  "/whitepaper",
);

export default function WhitepaperPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="container hero-split">
          <div className="hero-text">
            <span className="kicker">White paper · February 2026</span>
            <h1>Blending instinct <span className="quiet">with</span> <Glyph name="spark" tilt={-6} word="intelligence" /></h1>
            <p className="lede">How AI-powered tools are reshaping SME growth in African markets: the opportunity, the technology behind BeamX&apos;s products, and where it goes next.</p>
            <div className="actions">
              <a className="btn btn-primary" href="#download">Get the free PDF</a>
            </div>
            <p className="hero-note">18 pages · by Obinna Nweke · about 10 minutes to read</p>
          </div>
          <div className="paper-cover" aria-hidden="true">
            <img src="/assets/logo-colour.png" alt="" />
            <span className="meta">Technical white paper</span>
            <strong>Blending Instinct with Intelligence</strong>
            <span>How AI-powered tools are reshaping SME growth in African markets</span>
            <span className="meta">February 2026</span>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container split">
          <div>
            <h2>The short <Glyph name="book" tilt={5} word="version" /></h2>
          </div>
          <div>
            <p className="lede">Small and medium businesses that grew on founder intuition and manual processes now compete with data-native companies that see every part of their operation in real time.</p>
            <p className="muted">BeamX exists to close that gap. The paper sets out the market opportunity, how our AI pipeline turns a business&apos;s context into strategy-grade recommendations, how Beacon, Stellar and Luna cover the business lifecycle, a composite case study, and the roadmap to 2027.</p>
          </div>
        </div>
      </section>

      <section className="on-card">
        <div className="container">
          <div className="section-head">
            <h2>What&apos;s <Glyph name="layers" tilt={-5} word="inside" /></h2>
          </div>
          <div className="reasons">
            <div className="reason"><h4>The market</h4><p>The business intelligence market, and why African SMEs are underserved by it.</p></div>
            <div className="reason"><h4>The technology</h4><p>Structured prompt chains, fine-tuned models and retrieval, built for consistent, explainable output.</p></div>
            <div className="reason"><h4>The products</h4><p>Beacon, Stellar and Luna in depth: from testing an idea to running and marketing the business.</p></div>
            <div className="reason"><h4>The roadmap</h4><p>2025 to 2027: from the foundation to agentic AI, across Africa and the US.</p></div>
          </div>
        </div>
      </section>

      <section id="download">
        <div className="container split">
          <div>
            <h2>Get your <Glyph name="mail" tilt={5} word="copy" /></h2>
            <p className="lede">Tell us where to send it. You can download it straight away, and we&apos;ll email you the link too.</p>
          </div>
          <div className="card" style={{ padding: "32px" }}>
            <WhitepaperGate />
          </div>
        </div>
      </section>

      <Cta />
    </main>
  );
}
