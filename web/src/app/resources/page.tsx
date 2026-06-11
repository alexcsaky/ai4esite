import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Resources from "@/components/Resources";

export const metadata: Metadata = {
  title: "Resources · Wiser Societies",
  description:
    "The research and writing the Wiser Societies field map draws on: design sketches, papers, and essays on AI for epistemics and coordination.",
};

export default function ResourcesPage() {
  return (
    <div className="site">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="page">
        <Resources />
      </main>
      <SiteFooter />
    </div>
  );
}
