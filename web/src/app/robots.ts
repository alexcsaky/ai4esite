import type { MetadataRoute } from "next";

// NOTE: uses the placeholder domain from layout metadataBase — update before launch.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://wisersocieties.org/sitemap.xml",
  };
}
