import Link from "next/link";
import { Cta } from "@/components/Cta";
import { Icon } from "@/components/Icon";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";
import { Glyph } from "@/components/Glyph";
import { Rebus } from "@/components/Rebus";

export const metadata = pageMetadata(
  "BeamX Foundation",
  "The BeamX Foundation partners with Nigerian universities to give students free, practical training in data, marketing and business, and a path into their first role.",
  "/foundation",
);

export default function FoundationPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="container hero-split">
          <div className="hero-text">
            <h1>Free, practical <Glyph name="cap" tilt={-6} word="training" /> for students <span className="quiet">in data, marketing and business</span></h1>
            <p className="lede">We partner with universities to teach what we use every day, and to give students a path into their first role.</p>
            <div className="actions">
              <Link className="btn btn-primary" href="/contact">Partner with us</Link>
              <a className="btn btn-secondary" href="#support">Fund a cohort</a>
            </div>
          </div>
          <Rebus
            label="Students, plus free training, equals a path into a first role"
            pieces={[
              { note: "students", art: <Icon name="cap" /> },
              { note: "free training", photo: "/assets/home/teaching.jpg" },
              { note: "a path into a first role", tone: "hot", art: <><Icon name="book" /><Icon name="users" /><Icon name="flag" /></> },
            ]}
          />
        </div>
      </section>

      <section className="on-card">
        <div className="container split">
          <div>
            <h2>Share <Glyph name="book" tilt={6} word="what we know" /></h2>
            <p className="lede mb-0">Everything is free for students. Programs are built on real business problems from our consulting work.</p>
          </div>
          <div className="rows">
            <div className="row"><h4>Free training</h4><p>Workshops and courses in data, analytics, marketing and business strategy</p></div>
            <div className="row"><h4>Free resources</h4><p>Templates, guides and toolkits students can use straight away</p></div>
            <div className="row"><h4>Competitions</h4><p>Case and analytics challenges built on real business problems</p></div>
            <div className="row"><h4>Fellowship</h4><p>A selective program with mentorship and real project work at BeamX</p></div>
            <div className="row"><h4>Mentorship</h4><p>Ongoing career and project guidance from BeamX consultants</p></div>
            <div className="row"><h4>Keynotes and lectures</h4><p>Guest lectures for partner departments and student bodies</p></div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <h2>Working with <Glyph name="building" tilt={-5} word="universities" /></h2>
          </div>
          <div className="split">
            <div className="card" style={{ padding: "32px" }}>
              <span className="meta">Formal partnership</span>
              <h3 className="mt-16">University of Ibadan</h3>
              <p>A partnership covering teaching and mentorship of marketing students. In 2026 BeamX hosted 3 interns from the university and delivered a keynote to the Department of Marketing and Consumer Studies, recognized with an award from the university.</p>
            </div>
            {/* TODO: add University of Nigeria once campus and partnership scope are confirmed. */}
            <div style={{ padding: "32px 0" }}>
              <h3>Your university</h3>
              <p className="muted">We're adding partner universities. If your department wants practical training, competitions or mentorship for students, let's talk.</p>
              <Link className="link" href="/contact">Become a partner <Icon name="arrow" /></Link>
            </div>
          </div>
          {/* TODO: add verified impact numbers (students trained, mentorship hours, competitions run) as a .stats row. */}
        </div>
      </section>

      <section id="support" className="on-card">
        <div className="container split">
          <div>
            <h2>Fund the next <Glyph name="users" tilt={5} word="cohort" /></h2>
            <p className="lede">We're seeking grants and sponsorships to fund new cohorts, competitions and fellowships. Every funder receives a report on every program they support.</p>
            <a className="btn btn-primary" href={`mailto:${SITE.EMAIL}?subject=Supporting%20the%20BeamX%20Foundation`}>Talk to us about funding</a>
          </div>
          <div className="rows">
            <div className="row"><h4>Full name</h4><p>BeamX Technology Foundation</p></div>
            <div className="row"><h4>Relationship</h4><p>The not-for-profit arm of BeamX Solutions</p></div>
          </div>
        </div>
      </section>

      <Cta />
    </main>
  );
}
