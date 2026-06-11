import Image from "next/image";
import { hero, heroProof, sketchBand } from "@/content/site";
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
        <div className="proof-strip anim d5" aria-label={heroProof.label}>
          <span className="proof-label">{heroProof.label}</span>
          <ul>
            {heroProof.marks.map((m) => (
              <li key={m.name}>
                <a href={m.href} target="_blank" rel="noreferrer" className="proof-mark">
                  {m.logo && <Image src={m.logo} alt="" width={20} height={20} />}
                  <span>{m.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="sketch-band anim d5">
          {sketchBand.map((s) => (
            <a key={s.domainId} href={`#${s.domainId}`} className="sketch-thumb">
              <Image src={s.src} alt={s.alt} width={300} height={200} priority />
            </a>
          ))}
          <p className="sketch-band-credit">
            Design sketches by{" "}
            <a href="https://www.forethought.org/research/design-sketches-for-a-more-sensible-world" target="_blank" rel="noreferrer">
              Forethought
            </a>
            . Click one to see what it needs.
          </p>
        </div>
      </div>
    </section>
  );
}
