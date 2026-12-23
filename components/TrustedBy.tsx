import Link from "next/link";

// The "trusted by" strip under the home hero: one quiet line, then a row of
// one-colour logos. Hovering a logo swaps it for a pill saying what's behind
// the link.
// TODO: each name needs written approval before going live (same as the cases
// on /work). Logos are white cut-outs of each organisation's own artwork
// (perficientlogisticsltd.com, nigerianbar.org.ng, maple-maven-designs.netlify.app,
// ui.edu.ng, ibomair.com, feedtorise.org); ask each for an official SVG before launch.
type Client = { name: string; href: string; tag: "Case study" | "Partner" | "Client"; logo: string; h: number; label?: string };

const CLIENTS: Client[] = [
  { name: "Perficient Logistics", href: "/work#perficient", tag: "Case study", logo: "/assets/clients/perficient.png", h: 40 },
  { name: "Nigerian Bar Association, Anaocha Branch", href: "/work#nba-anaocha", tag: "Case study", logo: "/assets/clients/nba.png", h: 46, label: "NBA" },
  { name: "Maple Maven Design", href: "/work#maple-maven", tag: "Case study", logo: "/assets/clients/maple-maven.png", h: 56 },
  { name: "Affixdot", href: "/work#affixdot", tag: "Case study", logo: "/assets/clients/affixdot.png", h: 30 },
  { name: "Ibom Air", href: "/work", tag: "Client", logo: "/assets/clients/ibom-air.png", h: 34 },
  { name: "Feed to Rise", href: "/work", tag: "Client", logo: "/assets/clients/feed-to-rise.svg", h: 34, label: "Feed to Rise" },
  { name: "University of Ibadan", href: "/foundation", tag: "Partner", logo: "/assets/clients/university-of-ibadan.png", h: 40 },
];

export function TrustedBy() {
  return (
    <div className="trusted">
      <p className="trusted-caption">Trusted by businesses, professional bodies and universities across Nigeria</p>
      <ul className="trusted-row">
        {CLIENTS.map((c) => (
          <li key={c.name}>
            <Link className="trusted-item" href={c.href} aria-label={`${c.name}: ${c.tag.toLowerCase()}`}>
              <span className="trusted-mark">
                <img src={c.logo} alt="" style={{ height: c.h }} />
                {c.label && <span className="trusted-label">{c.label}</span>}
              </span>
              <span className="trusted-pill" aria-hidden="true">{c.tag}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
