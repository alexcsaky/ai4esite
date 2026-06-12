import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import FieldMap from "@/components/FieldMap";

export const metadata: Metadata = {
  title: "The Field · Wiser Societies",
  description:
    "The field map for AI for epistemics and coordination: four domains, the tools each one needs, who is already building, and where to go deeper.",
};

export default function FieldPage() {
  return (
    <div className="site">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="page">
        <FieldMap eager />
      </main>
      <SiteFooter />
    </div>
  );
}
