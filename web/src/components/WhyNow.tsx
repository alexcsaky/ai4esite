import { whyNow, domains } from "@/content/site";

export default function WhyNow() {
  return (
    <section id="vision" className="why">
      <div className="wrap">
        <div className="why-top">
          <span className="eyebrow">
            <span className="eyebrow-rule" />
            Why this, why now
          </span>
          <h2 className="section-title">{whyNow.heading}</h2>
          <p className="why-body">{whyNow.body}</p>
          <p className="why-leadin">{whyNow.pillarLeadIn}</p>
        </div>

        <div className="pillars">
          {domains.map((d, i) => (
            <div className="pillar" key={d.id}>
              <div className="pillar-n">{String(i + 1).padStart(2, "0")}</div>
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
