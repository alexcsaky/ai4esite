import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // hero + spot sketches are shown large; allow a high-quality tier alongside the default
    qualities: [75, 95],
  },
};

export default nextConfig;
