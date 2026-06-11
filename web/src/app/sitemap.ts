import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/field`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/funding`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/resources`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
