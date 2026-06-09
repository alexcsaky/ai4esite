import { whyNow, domains } from "@/content/site";
import { emphasise } from "@/lib/emphasis";

export default function WhyNow() {
  return (
    <section id="vision" className="why">
      <div className="wrap">
        <div className="why-top center">
          <span className="eyebrow">Why this, why now</span>
          <h2 className="section-title">{whyNow.heading}</h2>
          <p className="lede">{whyNow.body[0]}</p>
          <p className="why-pullout">{emphasise(whyNow.pullout)}</p>
          <p className="lede lede-follow">{whyNow.body[1]}</p>
          <p className="why-leadin">{whyNow.pillarLeadIn}</p>
        </div>

        <div className="pillars">
          {domains.map((d, i) => (
            <div className="pillar" key={d.id}>
              <div className="pillar-n">{i + 1}</div>
              <h3>{d.pillar}</h3>
              <p>{d.pillarBlurb}</p>
            </div>
          ))}
        </div>

        <p className="why-compound">{whyNow.closing}</p>
      </div>
    </section>
  );
}
