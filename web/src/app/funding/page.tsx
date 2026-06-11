import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import FundingForm from "@/components/FundingForm";

export const metadata: Metadata = {
  title: "Funding · Wiser Societies",
  description:
    "Get your work on AI for epistemics and coordination in front of funders. We connect promising builders with funders interested in this field.",
};

export default function FundingPage() {
  return (
    <div className="site">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="page">
        <div className="wrap">
          <div className="page-intro">
            <span className="eyebrow">Funding</span>
            <h1 className="section-title">Get your work in front of funders</h1>
            <p className="lede">
              There is real money looking for the right people to back. If you&rsquo;re building
              tools for wiser decisions, a shared reality we can trust, clear sight, or
              coordination that was impossible before, tell us. When we see a fit, we make the
              introduction.
            </p>
          </div>
          <div className="page-form-wrap">
            <FundingForm />
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
