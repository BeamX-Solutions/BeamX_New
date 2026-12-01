import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `npm run build` writes plain HTML/CSS/JS to out/, deployable to any static host.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
