import type { Metadata } from "next";

const HOME_TITLE = "BeamX Solutions | Business consulting that builds what it recommends";

// Pass `null` as the title for the home page.
export function pageMetadata(title: string | null, description: string): Metadata {
  const fullTitle = title ? `${title} | BeamX Solutions` : HOME_TITLE;
  return {
    title: { absolute: fullTitle },
    description,
    openGraph: {
      title: fullTitle,
      description,
      type: "website",
      siteName: "BeamX Solutions",
    },
  };
}
