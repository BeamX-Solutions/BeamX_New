// Platforms BeamX builds with. White cut-outs of each company's logo, shown
// as a reference to the tools we use, not as clients or partners.
const TOOLS = [
  { name: "Power BI", logo: "/assets/tools/power-bi.png", h: 24 },
  { name: "Tableau", logo: "/assets/tools/tableau.png", h: 36 },
  { name: "Snowflake", logo: "/assets/tools/snowflake.png", h: 30 },
  { name: "Databricks", logo: "/assets/tools/databricks.png", h: 24 },
  { name: "AWS", logo: "/assets/tools/aws.png", h: 34 },
  { name: "OpenAI", logo: "/assets/tools/openai.png", h: 30 },
  { name: "Claude", logo: "/assets/tools/claude.png", h: 28 },
  { name: "Plaid", logo: "/assets/tools/plaid.png", h: 26 },
];

export function ToolsStrip() {
  return (
    <ul className="tools-strip" aria-label="Tools we build with">
      {TOOLS.map((t) => (
        <li key={t.name}><img src={t.logo} alt={t.name} style={{ height: t.h }} loading="lazy" /></li>
      ))}
    </ul>
  );
}
