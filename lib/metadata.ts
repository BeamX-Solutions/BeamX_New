import type { Metadata } from "next";
import { SITE } from "@/lib/site";

const HOME_TITLE = "BeamX Solutions | Business consulting that builds what it recommends";
const SHARE_IMAGE = { url: "/assets/og-image.png", width: 1200, height: 630, alt: "BeamX Solutions" };

/**
 * Page metadata: title, description, canonical URL and share tags.
 * Pass `null` as the title for the home page. `path` is the page's own route
 * ("/about"); it becomes the canonical URL on the apex domain.
 * `noindex` keeps transactional pages out of search results.
 */
export function pageMetadata(
  title: string | null,
  description: string,
  path: string,
  { noindex = false }: { noindex?: boolean } = {},
): Metadata {
  const fullTitle = title ? `${title} | BeamX Solutions` : HOME_TITLE;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      type: "website",
      siteName: "BeamX Solutions",
      locale: "en_NG",
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [SHARE_IMAGE.url],
    },
  };
}

/** Absolute URL on the canonical host, for JSON-LD and the sitemap. */
export const absoluteUrl = (path = "/") => new URL(path, SITE.SITE_URL).toString();
