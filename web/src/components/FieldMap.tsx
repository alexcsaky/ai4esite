import Image from "next/image";
import Link from "next/link";
import { domains, fieldMap } from "@/content/site";
import { emphasise } from "@/lib/emphasis";

const accentClass: Record<string, string> = {
  "cognitive-sovereignty": "d-terra",
  "shared-reality": "d-teal",
  "clear-sight": "d-honey",
  coordination: "d-rose",
};

export default function FieldMap() {
  return (
    <section id="field" className="field">
      <div className="wrap">
        <div className="field-intro center">
          <span className="eyebrow">The field map</span>
          <h2 className="section-title">{fieldMap.heading}</h2>
          <p className="lede">{fieldMap.intro}</p>
        </div>

        {domains.map((d, i) => (
          <article
            key={d.id}
            id={d.id}
            className={`domain ${accentClass[d.id] ?? "d-terra"}${i % 2 === 1 ? " flip" : ""}`}
          >
            <div className="art">
              <span className="wash" />
              <Image
                src={d.sketch}
                alt={`Forethought design sketches for ${d.pillar.toLowerCase()}`}
                width={1024}
                height={1024}
                priority={i === 0}
                sizes="(max-width: 900px) 80vw, 430px"
              />
              <a className="sketch-credit" href={d.clusterUrl} target="_blank" rel="noreferrer">
                Design sketch · Forethought
              </a>
            </div>
            <div className="meta">
              <a className="cluster" href={d.clusterUrl} target="_blank" rel="noreferrer">
                <span className="dnum">{String(i + 1).padStart(2, "0")}</span>
                {d.cluster} →
              </a>
              <h3 className="domain-title">{d.pillar}</h3>
              <p className="blurb">{d.mapBlurb}</p>

              <div className="grp">
                <div className="grp-h">Tools to build</div>
                <ul className="tools">
                  {d.build.map((t) => (
                    <li key={t.name}>
                      <details>
                        <summary>{t.name}</summary>
                        <p>{t.desc}</p>
                        {t.sketch && (
                          <span className="tool-sketch">
                            <Image
                              src={t.sketch}
                              alt={`Forethought design sketch: ${t.name}`}
                              width={640}
                              height={420}
                            />
                            <a href={d.clusterUrl} target="_blank" rel="noreferrer">
                              Design sketch · Forethought
                            </a>
                          </span>
                        )}
                      </details>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grp">
                <div className="grp-h">Shipping now</div>
                {d.shippingNow.length === 0 ? (
                  <p className="invite">
                    <Link href="/#join">Wide open. Building here? Get in touch →</Link>
                  </p>
                ) : (
                  <div className="ship">
                    {d.shippingNow.map((s) =>
                      s.href ? (
                        <a key={s.name} className="chip" href={s.href} target="_blank" rel="noreferrer">
                          {s.logo && <Image src={s.logo} alt="" width={16} height={16} />}
                          {s.name}
                        </a>
                      ) : (
                        <span key={s.name} className="chip chip-flat">
                          {s.name}
                        </span>
                      )
                    )}
                  </div>
                )}
              </div>

              <div className="grp deeper">
                <div className="grp-h">Go deeper</div>
                {d.goDeeper.map((g) => (
                  <a key={g.label} href={g.href} target="_blank" rel="noreferrer">
                    {g.label}
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}

        <p className="field-closing-lead">{fieldMap.closingLead}</p>
        <p className="field-closing">{emphasise(fieldMap.closing)}</p>
      </div>
    </section>
  );
}
