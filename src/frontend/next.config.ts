import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Product images live in the R2 bucket behind the CDN domain (US-001).
    remotePatterns: [new URL("https://cdn.photohoangdung.website/**")],
  },
};

export default nextConfig;
