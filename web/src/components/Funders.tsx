import { funders } from "@/content/site";

export default function Funders() {
  return (
    <section className="funders">
      <div className="wrap">
        <div className="center">
          <span className="eyebrow">You won&apos;t be alone</span>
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
      </div>
    </section>
  );
}
