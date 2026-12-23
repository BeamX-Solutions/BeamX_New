import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@/components/Analytics";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Motion } from "@/components/Motion";
import { NewsletterPopup } from "@/components/NewsletterPopup";
import { Tracking } from "@/components/Tracking";
import { absoluteUrl } from "@/lib/metadata";
import { SITE } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.SITE_URL),
  icons: {
    icon: [
      { url: "/assets/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/assets/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: { url: "/assets/apple-touch-icon.png", sizes: "180x180" },
  },
};

// Structured data for search engines: who BeamX is and how to reach it.
const JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BeamX Solutions",
    url: absoluteUrl("/"),
    logo: absoluteUrl("/assets/logo-colour.png"),
    description: "BeamX turns scattered data into decisions: data infrastructure, decision science, and a team and AI agents to act on the results.",
    email: SITE.EMAIL,
    telephone: SITE.PHONE,
    foundingDate: "2023",
    address: {
      "@type": "PostalAddress",
      streetAddress: "97 Adeola Odeku Street, 2nd Floor, Union Bank Building",
      addressLocality: "Victoria Island, Lagos",
      addressCountry: "NG",
    },
    sameAs: [SITE.LINKEDIN, SITE.INSTAGRAM, SITE.FACEBOOK, SITE.X, SITE.BLOG],
  },
  { "@context": "https://schema.org", "@type": "WebSite", name: "BeamX Solutions", url: absoluteUrl("/") },
];

export const viewport: Viewport = {
  themeColor: "#03203d",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Runs before first paint: hides reveal-on-scroll content only when JS is on and motion is welcome. */}
        <script
          dangerouslySetInnerHTML={{
            // If the app bundle never runs, show everything after 3s rather than leave it hidden.
            __html: `if(!matchMedia("(prefers-reduced-motion: reduce)").matches){var d=document.documentElement;d.classList.add("motion");setTimeout(function(){if(!window.__motion)d.classList.remove("motion")},3000)}`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Inter+Tight:wght@400;500&family=IBM+Plex+Mono:wght@400;500&family=Caveat:wght@500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
        />
        <div className="progress" aria-hidden="true" />
        <Header />
        {children}
        <Footer />
        <Motion />
        <Analytics />
        <NewsletterPopup />
        <Tracking />
      </body>
    </html>
  );
}
