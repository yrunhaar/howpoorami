import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Two root layouts ((en) and [slug]) need one shared 404 page.
  experimental: { globalNotFound: true },
};

export default nextConfig;
