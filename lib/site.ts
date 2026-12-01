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

export const NAV = [
  { href: "/consulting", label: "Consulting" },
  { href: "/platform", label: "GDI Platform" },
  { href: "/us-expansion", label: "US Expansion" },
  { href: "/work", label: "Our Work" },
  { href: "/foundation", label: "Foundation" },
  { href: "/about", label: "About" },
] as const;
