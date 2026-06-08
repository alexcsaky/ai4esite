import Image from "next/image";
import { domains } from "@/content/site";

const accentClass: Record<string, string> = {
  "cognitive-sovereignty": "d-terra",
  "shared-reality": "d-teal",
  "clear-sight": "d-honey",
  coordination: "d-sage",
};

export default function FieldMap() {
  return (
    <section id="field" className="field">
      <div className="wrap">
        <div className="field-intro">
          <span className="eyebrow">
            <span className="eyebrow-rule" />
            The field map
          </span>
          <h2 className="section-title">A whole field is waiting to be built</h2>
          <p className="field-intro-p">
            Here are four domains, the kinds of tools each one needs, and some of the people
            starting to build them.
          </p>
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
                alt={`${d.pillar} — concept sketch`}
                width={1024}
                height={1024}
                sizes="(max-width: 900px) 80vw, 430px"
              />
            </div>
            <div className="meta">
              <div className="cluster">
                <span className="dnum">{String(i + 1).padStart(2, "0")}</span>
                {d.cluster} →
              </div>
              <h3 className="domain-title">{d.pillar}</h3>
              <p className="blurb">{d.mapBlurb}</p>

              <div className="grp">
                <div className="grp-h">Tools to build</div>
                <ul className="tools">
                  {d.build.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>

              <div className="grp">
                <div className="grp-h">Shipping now</div>
                {d.shippingNow.length === 0 ? (
                  <p className="invite">Wide open. Building here? Get in touch →</p>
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

        <p className="field-closing">
          Which one will <span className="pen">you</span> build?
        </p>
      </div>
    </section>
  );
}
