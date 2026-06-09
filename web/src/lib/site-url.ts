// Canonical site origin for robots/sitemap. Falls back to the Vercel
// production URL (same source Next uses for metadataBase); replace with the
// real domain once one exists.
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";
