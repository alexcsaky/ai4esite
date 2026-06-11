import { domains, resources, resourceLibrary } from "@/content/site";

export default function Resources() {
  return (
    <section id="resources" className="resources">
      <div className="wrap">
        <div className="center">
          <span className="eyebrow">{resources.eyebrow}</span>
          <h2 className="section-title">{resources.heading}</h2>
          <p className="lede">{resources.intro}</p>
        </div>

        {resourceLibrary.map((sec) => (
          <div className="res-section" key={sec.heading}>
            <h3 className="res-sec-h">{sec.heading}</h3>
            {sec.items.map((r) => (
              <div className="res-item" key={r.title}>
                <a href={r.href} target="_blank" rel="noreferrer">
                  {r.title}
                </a>
                {r.note && <span className="res-note">{r.note}</span>}
                <p>{r.desc}</p>
              </div>
            ))}
          </div>
        ))}

        <div className="res-section">
          <h3 className="res-sec-h">Go deeper by domain</h3>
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
