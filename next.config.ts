import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export a fully static site so it can be hosted anywhere (no Node server required).
  output: "export",
  images: {
    // next/image optimisation is disabled for static export.
    unoptimized: true,
  },
  // Emit folder-style routes (e.g. /about/index.html) for clean static hosting.
  trailingSlash: true,
};

export default nextConfig;
