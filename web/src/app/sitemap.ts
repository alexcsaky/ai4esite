import type { MetadataRoute } from "next";

// NOTE: uses the placeholder domain from layout metadataBase — update before launch.
const base = "https://wisersocieties.org";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/funding`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
