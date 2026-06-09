import { domains, resources } from "@/content/site";

export default function Resources() {
  return (
    <section id="resources" className="resources">
      <div className="wrap">
        <div className="center">
          <span className="eyebrow">{resources.eyebrow}</span>
          <h2 className="section-title">{resources.heading}</h2>
          <p className="lede">{resources.intro}</p>
        </div>
        <div className="res-grid">
          {domains.map((d) => (
            <div className="res-col deeper" key={d.id}>
              <h3 className="res-h">{d.pillar}</h3>
              {d.goDeeper.map((g) => (
                <a key={g.label} href={g.href} target="_blank" rel="noreferrer">
                  {g.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
