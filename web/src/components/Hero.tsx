import Image from "next/image";
import { hero } from "@/content/site";
import { emphasise } from "@/lib/emphasis";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="wrap hero-inner">
        <p className="eyebrow anim d1">{hero.eyebrow}</p>
        <h1 className="hero-title anim d2">{emphasise(hero.headline)}</h1>
        <p className="hero-lede anim d3">{emphasise(hero.subtitle)}</p>
        <div className="hero-cta anim d4">
          <a href="#join" className="btn btn-terra btn-big">
            {hero.primaryCta}
          </a>
          <a href="#field" className="ghost-link">
            {hero.secondaryCta} ↓
          </a>
        </div>
        <div className="hero-art anim d5">
          <Image
            src="/sketches/hero/hero-light.png"
            alt="An architect’s sketch of an abundant future civilisation being built"
            width={1024}
            height={670}
            priority
            quality={95}
            sizes="(max-width: 1024px) 90vw, 620px"
          />
        </div>
      </div>
    </section>
  );
}
