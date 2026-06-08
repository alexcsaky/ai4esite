import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import FundingForm from "@/components/FundingForm";

export const metadata: Metadata = {
  title: "Funding — Wiser Societies",
  description:
    "Register your interest in funding for work on AI for epistemics and coordination. We connect promising builders with funders interested in this field.",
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
            <span className="eyebrow">
              <span className="eyebrow-rule" />
              Funding
            </span>
            <h1 className="section-title">Register your interest in funding</h1>
            <p className="lede">
              There is real money looking for the right people to back in this space. If you are
              building tools for cognitive sovereignty, a shared reality we can trust, clear sight,
              or coordination that was impossible before, tell us about it. We will try to connect
              promising work with funders in our network who are interested in this field.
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
