// Site-wide values: change them here once and every page updates.
export const SITE = {
  CALENDLY: "https://calendly.com/beamxsolutions/connect",
  EMAIL: "info@beamxsolutions.com",
  PHONE: "+234 816 471 1076",
  PHONE_LINK: "+2348164711076",
  WHATSAPP: "https://wa.me/2348164711076",
  ADDRESS_LAGOS: "97 Adeola Odeku Street, 2nd Floor, Union Bank Building, Victoria Island, Lagos",
  INSTAGRAM: "https://www.instagram.com/beamxsolutions",
  BLOG: "https://blog.beamxsolutions.com/",
  LUNA_URL: "https://luna.beamxsolutions.com",
  STELLAR_URL: "https://stellar.beamxsolutions.com",
  // TODO: Beacon currently lives at /products/beacon on the old site. Point this at its new home.
  BEACON_URL: "https://beamxsolutions.com/products/beacon",
  SITE_URL: "https://www.beamxsolutions.com",
} as const;

export type NavItem = { href: string; label: string; desc: string; external?: boolean };
export type NavFeature = { kicker: string; title: string; body: string; href: string; cta: string; external?: boolean };
export type NavEntry = {
  href: string;
  label: string;
  // Entries with a menu open a panel; the top link stays reachable as "Overview".
  menu?: { items: NavItem[]; feature: NavFeature };
};

export const NAV: NavEntry[] = [
  {
    href: "/consulting",
    label: "Consulting",
    menu: {
      items: [
        { href: "/consulting#strategy", label: "Strategy and operations", desc: "Structure, processes and controls that scale." },
        { href: "/consulting#technology", label: "Technology and platforms", desc: "Booking sites, member portals, billing systems." },
        { href: "/consulting#marketing", label: "Marketing and growth", desc: "Launch plans, campaigns and a fractional CMO." },
        { href: "/consulting#ai", label: "AI strategy and implementation", desc: "Put AI to work safely, with a person in charge." },
        { href: "/consulting#data", label: "Data and decision support", desc: "Know your numbers and what they mean for your next move." },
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
        { href: SITE.BEACON_URL, label: "Beacon", desc: "Health scores and a ranked list of what to fix first.", external: true },
        { href: SITE.LUNA_URL, label: "Luna", desc: "An execution-ready marketing plan with weekly KPIs.", external: true },
        { href: SITE.STELLAR_URL, label: "Stellar", desc: "Validate a business idea before money is spent.", external: true },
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
];
