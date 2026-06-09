import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import WhyNow from "@/components/WhyNow";
import FieldMap from "@/components/FieldMap";
import Funders from "@/components/Funders";
import JoinCall from "@/components/JoinCall";
import Resources from "@/components/Resources";
import SiteFooter from "@/components/SiteFooter";

function Divider() {
  return (
    <div className="divider" aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}

export default function Home() {
  return (
    <div className="site">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <WhyNow />
        <Divider />
        <FieldMap />
        <Divider />
        <Funders />
        <JoinCall />
        <Resources />
      </main>
      <SiteFooter />
    </div>
  );
}
