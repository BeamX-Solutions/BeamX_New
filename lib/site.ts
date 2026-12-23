// Site-wide values: change them here once and every page updates.
export const SITE = {
  CALENDLY: "https://calendly.com/beamxsolutions/connect",
  EMAIL: "info@beamxsolutions.com",
  PHONE: "+234 816 471 1076",
  PHONE_LINK: "+2348164711076",
  WHATSAPP: "https://wa.me/2348164711076",
  ADDRESS_LAGOS: "97 Adeola Odeku Street, 2nd Floor, Union Bank Building, Victoria Island, Lagos",
  INSTAGRAM: "https://www.instagram.com/beamxsolutions",
  LINKEDIN: "https://www.linkedin.com/company/beamxsolutions",
  FACEBOOK: "https://www.facebook.com/beamxsolutions",
  X: "https://x.com/beamxsolutions",
  HOURS: "Monday to Friday, 9am to 5pm (WAT)",
  BLOG: "https://blog.beamxsolutions.com/",
  LUNA_URL: "https://luna.beamxsolutions.com",
  STELLAR_URL: "https://stellar.beamxsolutions.com",
  BEACON_URL: "/platform/beacon",
  // Canonical host is the apex domain (no www); www should 301 to it on Netlify.
  SITE_URL: "https://beamxsolutions.com",
} as const;

export type NavItem = { href: string; label: string; desc: string; external?: boolean };
export type NavFeature = { kicker: string; title: string; body: string; href: string; cta: string; external?: boolean };
export type NavEntry = {
  href: string;
  label: string;
  external?: boolean;
  mobileOnly?: boolean;
  // Entries with a menu open a panel; the top link stays reachable as "Overview".
  menu?: { items: NavItem[]; feature: NavFeature };
};

export const NAV: NavEntry[] = [
  {
    href: "/orbit",
    label: "Orbit",
    menu: {
      items: [
        { href: "/orbit#practices", label: "Data science suite", desc: "Customer, marketing, predictive and profitability analytics." },
        { href: "/orbit#packages", label: "Packages", desc: "Launch, Core and Command. Start where you are." },
        { href: "/work#projects", label: "Selected projects", desc: "Lifetime value, forecasting, attrition and maintenance models." },
        { href: "/consulting/business-reporting", label: "Business Reporting", desc: "A lighter start: one dashboard, a monthly report and an AI agent." },
      ],
      feature: {
        kicker: "BeamX Orbit",
        title: "From data to decisions",
        body: "Your systems connected, your questions answered, and a team to act on them. Live in about 30 days.",
        href: "/orbit",
        cta: "See how Orbit works",
      },
    },
  },
  {
    href: "/consulting",
    label: "Consulting",
    menu: {
      items: [
        { href: "/consulting#strategy", label: "Strategy and operations", desc: "Structure, processes and controls that scale." },
        { href: "/consulting#technology", label: "Technology and platforms", desc: "Booking sites, member portals, billing systems." },
        { href: "/consulting#marketing", label: "Marketing and growth", desc: "Launch plans, campaigns and a fractional CMO." },
        { href: "/consulting#ai", label: "AI strategy and implementation", desc: "Put AI to work safely, with a person in charge." },
        { href: "/consulting#data", label: "Data and decision science", desc: "Delivered as BeamX Orbit: data, models and action." },
        { href: "/consulting/marketing-plan-workshop", label: "Marketing Plan Workshop", desc: "One guided session, one practical marketing plan." },
      ],
      feature: {
        kicker: "Start here",
        title: "Four steps, starting with a free call",
        body: "30 minutes to learn your goals, numbers and constraints. No obligation.",
        href: SITE.CALENDLY,
        cta: "Book a free call",
        external: true,
      },
    },
  },
  {
    href: "/platform",
    label: "GDI Platform",
    menu: {
      items: [
        { href: SITE.BEACON_URL, label: "Beacon and Beacon Pro", desc: "Health scores and a ranked list of what to fix first." },
        { href: SITE.LUNA_URL, label: "Luna", desc: "An execution-ready marketing plan with weekly KPIs.", external: true },
        { href: SITE.STELLAR_URL, label: "Stellar", desc: "Validate a business idea before money is spent.", external: true },
        { href: "/platform/loan-approval-model", label: "Loan Approval Model", desc: "A sample machine learning model you can try." },
      ],
      feature: {
        kicker: "200+ businesses scored",
        title: "Your context in, ranked decisions out",
        body: "How the GDI platform turns what you tell it into an ordered list of moves.",
        href: "/platform",
        cta: "See how it works",
      },
    },
  },
  { href: "/work", label: "Our Work" },
  { href: "/foundation", label: "Foundation" },
  { href: "/about", label: "About" },
  { href: SITE.BLOG, label: "Blog", external: true },
  // The header's "Talk to us" link covers Contact on wide screens.
  { href: "/contact", label: "Contact", mobileOnly: true },
];
