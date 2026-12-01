import { Cta } from "@/components/Cta";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "About",
  "BeamX Solutions is a business consulting and decision intelligence company founded in Lagos in 2023, now operating in Nigeria and the United States.",
);

export default function AboutPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="container">
          <span className="kicker">About BeamX</span>
          <h1>We started as analysts and stopped stopping at the report</h1>
          <p className="lede">BeamX began as a data analytics consultancy in Lagos. Clients kept asking the same question after every report: "So what do we do now?" So we started building the platforms, running the campaigns and sitting in the room when decisions were made. Then we turned that way of working into software, the GDI platform, so more businesses could use it.</p>
        </div>
      </section>

      <section className="section-tight" style={{ paddingTop: "16px" }}>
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
            <h2>Help organizations make better decisions, faster</h2>
            <p className="muted mb-0">With data, AI, marketing and technology.</p>
          </div>
          <div>
            <span className="kicker">Vision</span>
            {/* TODO: vision statement marked [CONFIRM] in the company profile. */}
            <h2>A generation of African businesses that grow on clarity, not guesswork</h2>
            <p className="muted mb-0">At home and abroad.</p>
          </div>
        </div>
      </section>

      <section>
        <div className="container split">
          <div>
            <span className="kicker">Values</span>
            <h2>What we hold ourselves to</h2>
          </div>
          <div className="rows">
            <div className="row"><h4>Every move counts</h4><p>Small, well-made decisions compound into growth.</p></div>
            <div className="row"><h4>Advice is not enough</h4><p>We build and run what we recommend.</p></div>
            <div className="row"><h4>Proof over promise</h4><p>We measure our work and report on it, every week.</p></div>
            <div className="row"><h4>People first</h4><p>Data serves customers, members, staff and communities.</p></div>
            <div className="row"><h4>Share what we know</h4><p>Through the BeamX Foundation, we teach for free.</p></div>
          </div>
        </div>
      </section>

      <section className="on-card">
        <div className="container founder">
          <img src="/assets/obinna-headshot.jpeg" alt="Obinna Nweke, Founder and CEO of BeamX Solutions" width="345" height="230" loading="lazy" />
          <div>
            <span className="kicker">Leadership</span>
            <h2>Obinna Nweke, Founder and CEO</h2>
            <p className="muted">Obinna has spent about 8 years helping businesses acquire customers and grow, working where marketing, analytics and finance meet. He was a Decision Scientist at The Marketing Store Worldwide, supporting campaigns for McDonald's, T-Mobile and Samsung. Earlier, he was CMO of Buildzone Housing Solutions, where he built and launched the brand across multiple states, and worked in marketing technology at Netcore Cloud, training banks and businesses across Africa on marketing automation. He began his career in digital marketing at WSI Axon, where he led several marketing campaigns.</p>
            <ul className="creds">
              <li>MS Applied Statistics and Decision Analytics, Western Illinois University</li>
              <li>MBA in Artificial Intelligence, Nexford University</li>
              <li>BSc Marketing, Nnamdi Azikiwe University</li>
              <li>CIM Chartered Marketer</li>
              <li>Executive education, Lagos Business School, Pan-Atlantic University</li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <div className="container split">
          <div>
            <span className="kicker">The team</span>
            <h2>Eight people, two markets</h2>
            <p className="lede mb-0">A team across strategy, data, engineering and marketing, working between Nigeria and the US.</p>
          </div>
          <div>
            <div className="table-wrap">
              <table>
                <thead><tr><th scope="col">Entity</th><th scope="col">Jurisdiction</th></tr></thead>
                <tbody>
                  {/* TODO: add CAC RC number for BeamX Solutions Ltd, and the US entity once incorporated. */}
                  <tr><td><strong>BeamX Solutions Ltd</strong></td><td>Nigeria</td></tr>
                  <tr><td><strong>BeamX Technology Foundation</strong><br /><span className="meta">CAC Incorporated Trustees, no. 9802486</span></td><td>Nigeria</td></tr>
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
