import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BeamX Solutions",
    short_name: "BeamX",
    description: "Business consulting that builds what it recommends.",
    start_url: "/",
    display: "standalone",
    background_color: "#03203d",
    theme_color: "#03203d",
    icons: [
      { src: "/assets/icons/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/assets/icons/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
