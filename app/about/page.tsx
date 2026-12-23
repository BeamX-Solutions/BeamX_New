import { Cta } from "@/components/Cta";
import { pageMetadata } from "@/lib/metadata";
import { Icon } from "@/components/Icon";
import { Glyph } from "@/components/Glyph";
import { Rebus } from "@/components/Rebus";

export const metadata = pageMetadata(
  "About",
  "BeamX Solutions turns siloed data into decisions, then helps teams act on them. Founded in Lagos in 2023, now operating in Nigeria and the United States.",
  "/about",
);

export default function AboutPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="container hero-split">
          <div className="hero-text">
            <h1>We started as <Glyph name="chart" tilt={-6} word="analysts" /> <span className="quiet">and stayed to do the</span> <Glyph name="code" tilt={5} word="work" /></h1>
            <p className="lede">BeamX began as a data analytics consultancy in Lagos. Clients kept asking the same question after every report: "So what do we do now?" So we started building the platforms, running the campaigns and sitting in the room when decisions were made. Today BeamX Orbit takes a business from data to decisions to action, and the GDI platform puts the same way of working into software.</p>
          </div>
          <Rebus
            label="A report, plus the question what now, equals BeamX"
            pieces={[
              { note: "a report", art: <Icon name="chart" /> },
              { note: "said every client", tone: "hot", art: <span className="hand rebus-say">So what do we do now?</span> },
              { note: "that's how we got here", tone: "paper", art: <img src="/assets/logo-colour.png" alt="" /> },
            ]}
          />
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="stats">
            <div className="stat"><strong>2023</strong><span>Founded in Lagos, Nigeria</span></div>
            <div className="stat"><strong>2</strong><span>Markets, Nigeria and the United States</span></div>
            <div className="stat"><strong>8</strong><span>People across strategy, data, engineering and marketing</span></div>
            <div className="stat"><strong>200+</strong><span>Businesses served by Beacon and Luna</span></div>
          </div>
        </div>
      </section>

      <section className="on-card">
        <div className="container split">
          <div>
            <span className="kicker">Mission</span>
            <h2>Help organizations make better <Glyph name="target" tilt={-5} word="decisions," /> faster</h2>
            <p className="muted mb-0">With data, AI, marketing and technology.</p>
          </div>
          <div>
            <span className="kicker">Vision</span>
            {/* TODO: vision statement marked [CONFIRM] in the company profile. */}
            <h2>A generation of African businesses that <Glyph name="trend" tilt={5} word="grow" /> on clarity, not guesswork</h2>
            <p className="muted mb-0">At home and abroad.</p>
          </div>
        </div>
      </section>

      <section>
        <div className="container split">
          <div>
            <h2>What we hold <Glyph name="shield" tilt={-5} word="ourselves to" /></h2>
          </div>
          <div className="rows">
            <div className="row"><h4>Every move counts</h4><p>Small, well-made decisions compound into growth.</p></div>
            <div className="row"><h4>Advice is not enough</h4><p>We build and run what we recommend.</p></div>
            <div className="row"><h4>Proof over promise</h4><p>Every model is tested before it informs a decision.</p></div>
            <div className="row"><h4>People first</h4><p>Data serves customers, members, staff and communities.</p></div>
            <div className="row"><h4>Share what we know</h4><p>Through the BeamX Foundation, we teach for free.</p></div>
          </div>
        </div>
      </section>

      <section className="on-card">
        <div className="container founder">
          <img src="/assets/obinna-headshot.jpg" alt="Obinna Nweke, Founder and CEO of BeamX Solutions" width="346" height="460" loading="lazy" />
          <div>
            <h2>Obinna Nweke, Founder and CEO</h2>
            <p className="muted">Obinna brings about ten years of experience across marketing, analytics, and finance, working with global consumer brands and with banks and businesses across Africa. He has spent his career helping businesses acquire customers and grow, working where marketing, analytics and finance meet. He was a Decision Scientist at The Marketing Store Worldwide, supporting campaigns for McDonald's, T-Mobile and Samsung. Earlier, he was CMO of Buildzone Housing Solutions, where he built and launched the brand across multiple states, and worked in marketing technology at Netcore Cloud, training banks and businesses across Africa on marketing automation. He began his career in digital marketing at WSI Axon, where he led several marketing campaigns.</p>
            <ul className="creds">
              <li>MS Applied Statistics and Decision Analytics, Western Illinois University</li>
              <li>MBA in Artificial Intelligence, Nexford University</li>
              <li>BSc Marketing, Nnamdi Azikiwe University</li>
              <li>Executive education, Lagos Business School, Pan-Atlantic University</li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <div className="container split">
          <div>
            <h2>Eight <Glyph name="users" tilt={-5} word="people," /> two <Glyph name="globe" tilt={5} word="markets" /></h2>
            <p className="lede mb-0">A team across strategy, data, engineering and marketing, working between Nigeria and the US.</p>
          </div>
          <div>
            <div className="table-wrap">
              <table>
                <thead><tr><th scope="col">Entity</th><th scope="col">Jurisdiction</th></tr></thead>
                <tbody>
                  {/* TODO: add the US entity once incorporated. */}
                  <tr><td><strong>BeamX Solutions Ltd</strong></td><td>Nigeria</td></tr>
                  <tr><td><strong>BeamX Technology Foundation</strong></td><td>Nigeria</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <Cta />
    </main>
  );
}
