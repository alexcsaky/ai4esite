import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import WhyNow from "@/components/WhyNow";
import FieldMap from "@/components/FieldMap";
import Funders from "@/components/Funders";
import JoinCall from "@/components/JoinCall";
import SiteFooter from "@/components/SiteFooter";
import { heroVariant } from "@/content/site";

export default function Home() {
  return (
    <div className="site">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader overlayDark={heroVariant === "dark"} />
      <main id="main">
        <Hero />
        <WhyNow />
        <FieldMap />
        <Funders />
        <JoinCall />
      </main>
      <SiteFooter />
    </div>
  );
}
