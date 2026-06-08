import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import WhyNow from "@/components/WhyNow";
import FieldMap from "@/components/FieldMap";
import Funders from "@/components/Funders";
import JoinCall from "@/components/JoinCall";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <div className="site">
      <SiteHeader />
      <Hero />
      <WhyNow />
      <FieldMap />
      <Funders />
      <JoinCall />
      <SiteFooter />
    </div>
  );
}
