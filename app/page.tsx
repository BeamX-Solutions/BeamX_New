import type { CSSProperties } from "react";
import Link from "next/link";
import { AssessmentReport } from "@/components/AssessmentReport";
import { BlogPosts } from "@/components/BlogPosts";
import { Cta } from "@/components/Cta";
import { Glyph } from "@/components/Glyph";
import { Icon } from "@/components/Icon";
import { TrustedBy } from "@/components/TrustedBy";
import { MethodSteps } from "@/components/MethodSteps";
import { Photo } from "@/components/Photo";
import { RotatingWord } from "@/components/RotatingWord";
import { Scribble } from "@/components/Scribble";
import { Testimonials } from "@/components/Testimonials";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

// Split a sentence into word spans so the statement can light up line by line.
const words = (text: string) =>
  text.split(" ").map((w, i) => <span key={i} className="w">{w} </span>);

export const metadata = pageMetadata(
  null,
  "BeamX is a business consulting company. We review how your business runs, recommend the next steps, build them with our own teams, then track the results and improve them.",
  "/",
);

export default function HomePage() {
  return (
    <main id="main">
      <section className="hero">
        <div className="container">
          <div className="hero-copy enter">
            <h1>
              <span className="line">
                We review your{" "}
                <RotatingWord
                  items={[
                    { word: "business", icon: "building" },
                    { word: "operations", icon: "layers" },
                    { word: "income", icon: "coins" },
                    { word: "marketing", icon: "megaphone" },
                    { word: "systems", icon: "code" },
                  ]}
                />,
              </span>{" "}
              <span className="line"><span className="quiet">plan the</span> next <Glyph name="flag" tilt={6} word="steps" /></span>{" "}
              <span className="line"><span className="quiet">and</span> carry them out</span>
            </h1>
            <p className="lede">BeamX is a business consulting company. We look at how you operate and how money comes in, recommend what to do next, then our own teams build it, track it and keep improving it.</p>
            <div className="actions">
              <a className="btn btn-primary" href={SITE.CALENDLY} target="_blank" rel="noopener">Book a free call</a>
              <Link className="btn btn-secondary" href="/platform">See the GDI tools</Link>
            </div>
            <p className="hero-note">Free 30-minute call, in Lagos and US time zones</p>
          </div>

          {/* Moment: the business assessment report, set on a stage below the promise. */}
          <div className="hero-stage enter enter-2">
            <Scribble dir="down">it starts with a review like this</Scribble>
            <div className="stage-frame">
              <AssessmentReport />
            </div>
          </div>

          {/* TODO: client names need written approval before going live (see company profile). */}
          <TrustedBy />
        </div>
      </section>

      <section className="on-card">
        <div className="container">
          <p className="statement">{words("Most firms either advise or sell you a tool.")}<span>{words("We review your business, hand each next step to the team that can build it, then track what happens and improve it.")}</span></p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <h2><span className="nw">Review<Glyph name="eye" tilt={-6} />,</span> <span className="nw">recommend<Glyph name="fork" tilt={5} />,</span> <span className="nw">build<Glyph name="code" tilt={-4} />,</span> <Glyph name="trend" tilt={5} word="track" /></h2>
            <p>Then we go again. What the results show us shapes the next step.</p>
          </div>
          <MethodSteps />
        </div>
      </section>

      <section className="on-card">
        <div className="container">
          <div className="section-head">
            <h2><span className="quiet">Three ways to</span> work with <Glyph name="layers" tilt={-5} word="BeamX" /></h2>
          </div>
          <div className="bento bento-3">
            <Link className="bento-card" href="/consulting" data-reveal>
              <Photo src="/assets/home/consulting.jpg" alt="Three colleagues talking through a plan at a meeting table" need="BeamX team working with a client, at a table or whiteboard" />
              <div className="bento-copy">
                <h3>Consulting</h3>
                <p>We review your business, then build what it needs.</p>
              </div>
              <span className="go"><Icon name="arrow" /></span>
            </Link>
            <Link className="bento-card" href="/platform" data-reveal>
              <span className="bento-visual" aria-hidden="true">
                <span className="mini-apps">
                  <span className="mini-app"><Glyph name="compass" tilt={-6} tone="sky" /><b>Beacon</b><small>Health check</small></span>
                  <span className="mini-app"><Glyph name="megaphone" tilt={4} tone="sky" /><b>Luna</b><small>Marketing plan</small></span>
                  <span className="mini-app"><Glyph name="spark" tilt={-3} tone="sky" /><b>Stellar</b><small>Idea test</small></span>
                </span>
              </span>
              <div className="bento-copy">
                <h3>GDI Platform</h3>
                <p>Get your next steps from software, without a full consultation.</p>
              </div>
              <span className="go"><Icon name="arrow" /></span>
            </Link>
            <Link className="bento-card" href="/foundation" data-reveal>
              <Photo src="/assets/home/teaching.jpg" alt="A teacher explaining an equation on a whiteboard" need="Students at a BeamX workshop or the University of Ibadan keynote" />
              <div className="bento-copy">
                <h3>BeamX Foundation</h3>
                <p>Free, practical training for students.</p>
              </div>
              <span className="go"><Icon name="arrow" /></span>
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <h2><span className="quiet">Prefer to start on your own?</span> Pick the tool for your <Glyph name="trend" tilt={6} word="stage" /></h2>
          </div>
          <div className="bento bento-tools">
            <Link className="bento-card wide" href={SITE.BEACON_URL} data-reveal>
              <span className="bento-visual" aria-hidden="true">
                <span className="mini-score">
                  {[["Finance", 72], ["Digital", 48], ["Operations", 81], ["Growth", 64]].map(([k, v], i) => (
                    <span key={k} className={`mini-score-row${Number(v) < 50 ? " low" : ""}`}>
                      <span>{k}</span>
                      <span className="bar"><i style={{ width: `${v}%`, "--i": i } as CSSProperties} /></span>
                      <b className="figure">{v}</b>
                    </span>
                  ))}
                </span>
              </span>
              <div className="bento-copy">
                <h3>Beacon</h3>
                <p>A health score for each part of the business, and what to fix first.</p>
              </div>
              <span className="link">Check my business <Icon name="arrow" /></span>
            </Link>
            <a className="bento-card" href={SITE.STELLAR_URL} target="_blank" rel="noopener" data-reveal>
              <span className="bento-visual" aria-hidden="true">
                <span className="mini-verdict">
                  <span className="meta">Idea</span>
                  <b>Meal prep delivery, Lekki</b>
                  <span className="mini-checks">
                    <span className="ok">Demand</span>
                    <span className="ok">Margin</span>
                    <span className="warn">Competition</span>
                  </span>
                </span>
              </span>
              <div className="bento-copy">
                <h3>Stellar</h3>
                <p>Test an idea before you spend on it.</p>
              </div>
              <span className="link">Test my idea <Icon name="arrow" /></span>
            </a>
            <a className="bento-card" href={SITE.LUNA_URL} target="_blank" rel="noopener" data-reveal>
              <span className="bento-visual" aria-hidden="true">
                <span className="mini-cal">
                  <span className="meta">Content calendar · Week 1</span>
                  <span className="mini-cal-grid">
                    {[["Mon", ["Reel"]], ["Tue", ["Post"]], ["Wed", ["Reel", "Post"]], ["Thu", []], ["Fri", ["Promo"]]].map(([d, items]) => (
                      <span key={d as string} className="mini-cal-day">
                        {d as string}
                        {(items as string[]).map((t) => <i key={t} className={t.toLowerCase()}>{t}</i>)}
                      </span>
                    ))}
                  </span>
                </span>
              </span>
              <div className="bento-copy">
                <h3>Luna</h3>
                <p>A marketing plan with a content calendar and weekly KPIs.</p>
              </div>
              <span className="link">Build my plan <Icon name="arrow" /></span>
            </a>
          </div>
        </div>
      </section>

      {/* TODO: client names need written approval; add verified results where the profile says [ADD VERIFIED RESULT]. */}
      <section className="proof-band">
        <div className="container proof">
          <div className="proof-copy">
            <h2>We <Glyph name="code" tilt={-5} word="build" /> and <Glyph name="trend" tilt={5} word="run" /> <span className="quiet">what we recommend</span></h2>
            <p className="lede">Advice is not enough. The company that plans the work also does it, and stays to see if it's working.</p>
            <ul className="ticks">
              <li>Strategy, development and marketing in one company</li>
              <li>Results tracked every week, and the plan adjusted</li>
              <li>Rooted in Nigeria, operating in the US</li>
              <li>AI does the analysis, people make the call</li>
            </ul>
            <Link className="btn btn-secondary" href="/work">See our work</Link>
          </div>
          <div className="proof-stack">
            <Link className="proof-card" href="/work#perficient" style={{ "--tilt": "-3deg" } as CSSProperties}>
              <Photo src="/assets/home/perficient.jpg" alt="" need="Perficient: a chauffeur car or the December campaign creative" ratio="16 / 10" />
              <span className="meta">Perficient</span>
              <strong><span className="figure">7,000</span> people reached by one automated campaign</strong>
            </Link>
            <Link className="proof-card" href="/work#nba-anaocha" style={{ "--tilt": "2.5deg" } as CSSProperties}>
              <Photo src="/assets/home/nba-anaocha.jpg" alt="" need="NBA Anaocha: a branch event, or a screenshot of the member portal" ratio="16 / 10" />
              <span className="meta">NBA Anaocha Branch</span>
              <strong>Two member portals, run under a formal SLA</strong>
            </Link>
            <Link className="proof-card" href="/work#maple-maven" style={{ "--tilt": "-1.5deg" } as CSSProperties}>
              <Photo src="/assets/home/maple-maven.jpg" alt="" need="Maple Maven Designs: the studio or a finished interior" ratio="16 / 10" />
              <span className="meta">Maple Maven Designs</span>
              <strong>Approvals, SOPs and controls for a growing studio</strong>
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <h2>What changes after working with <Glyph name="trend" tilt={5} word="BeamX" /></h2>
          </div>
          <Testimonials />
        </div>
      </section>

      <section className="on-card">
        <div className="container founder">
          <img src="/assets/obinna-headshot.jpeg" alt="Obinna Nweke, Founder and CEO of BeamX Solutions" width="345" height="230" loading="lazy" />
          <div>
            <blockquote>Small, well-made decisions compound into growth</blockquote>
            <p className="who"><strong>Obinna Nweke</strong>, Founder and CEO. Formerly Decision Scientist at The Marketing Store Worldwide, supporting campaigns for McDonald's, T-Mobile and Samsung.</p>
            <ul className="creds">
              <li>MS Applied Statistics and Decision Analytics</li>
              <li>MBA, Artificial Intelligence</li>
            </ul>
            <p className="mt-32 mb-0"><Link className="link" href="/about">About BeamX and the team <Icon name="arrow" /></Link></p>
          </div>
        </div>
      </section>

      <section>
        <div className="container split center">
          <Photo src="/assets/home/teaching.jpg" alt="A teacher explaining an equation on a whiteboard" need="University of Ibadan keynote or award, or students in a BeamX session" ratio="5 / 4" />
          <div>
            <h2>Share <Glyph name="book" tilt={6} word="what we know" /></h2>
            <p className="lede">Free, practical training for students, run with universities.</p>
            <ul className="pills">
              <li>Free training</li>
              <li>Competitions</li>
              <li>Fellowship</li>
              <li>Keynotes</li>
            </ul>
            <Link className="link" href="/foundation">Programs and how to support them <Icon name="arrow" /></Link>
          </div>
        </div>
      </section>

      <BlogPosts />

      <Cta />
    </main>
  );
}
