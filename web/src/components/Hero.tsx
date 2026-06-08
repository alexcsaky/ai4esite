import Image from "next/image";
import { hero } from "@/content/site";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow anim d1">
            <span className="eyebrow-rule" />
            {hero.eyebrow}
          </p>
          <h1 className="hero-title anim d2">{hero.headline}</h1>
          <p className="hero-lede anim d3">{hero.subtitle}</p>
          <div className="hero-cta anim d4">
            <a href="#join" className="btn btn-terra btn-big">
              {hero.primaryCta}
            </a>
            <a href="#field" className="ghost-link">
              {hero.secondaryCta} ↓
            </a>
          </div>
        </div>
        <div className="hero-art anim d5">
          <Image
            className="art-light"
            src="/sketches/hero/hero-light.png"
            alt="An architect's sketch of an abundant future civilisation being built"
            width={1024}
            height={1536}
            priority
            quality={95}
            sizes="(max-width: 1024px) 80vw, 520px"
          />
          <Image
            className="art-dark"
            src="/sketches/hero/hero-dark.png"
            alt="An architect's sketch of an abundant future civilisation rising under a dramatic sky"
            width={1024}
            height={1536}
            priority
            quality={95}
            sizes="(max-width: 1024px) 80vw, 520px"
          />
        </div>
      </div>
    </section>
  );
}
