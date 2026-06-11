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
            className={`domain ${accentClass[d.id] ?? "d-terra"}${i % 2 === 1 ? " flip" : ""}`}
          >
            <div className="art">
              <span className="wash" />
              <Image
                src={d.sketch}
                alt={`Concept sketch for ${d.pillar.toLowerCase()}`}
                width={1024}
                height={1024}
                sizes="(max-width: 900px) 80vw, 430px"
              />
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
                    {d.shippingNow.map((s) => (
                      <span key={s} className="s">
                        {s}
                      </span>
                    ))}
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
