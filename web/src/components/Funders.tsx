import Image from "next/image";
import { funders } from "@/content/site";

export default function Funders() {
  return (
    <section className="funders">
      <div className="wrap funders-grid">
        <div>
          <span className="eyebrow">
            <span className="eyebrow-rule" />
            You won&apos;t be alone
          </span>
          <h2 className="section-title">{funders.heading}</h2>
          {funders.body.map((p, i) => (
            <p className="funders-p" key={i}>
              {p}
            </p>
          ))}
          <div className="funders-cta">
            <a href="#join" className="btn btn-terra btn-big">
              {funders.cta}
            </a>
          </div>
        </div>
        <div className="funders-art">
          <Image
            src="/sketches/spot/building-together.png"
            alt="A sketch of builders working together"
            width={1024}
            height={1536}
            sizes="(max-width: 900px) 70vw, 380px"
          />
        </div>
      </div>
    </section>
  );
}
