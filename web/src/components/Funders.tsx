import Image from "next/image";
import { funders } from "@/content/site";
import QuoteMarquee from "@/components/QuoteMarquee";

export default function Funders() {
  return (
    <section className="funders">
      <div className="wrap center">
        <h2 className="section-title">{funders.heading}</h2>
        {funders.body.map((p, i) => (
          <p className="lede" key={i}>
            {p}
          </p>
        ))}

        <div className="wall-logos" aria-label={funders.logosLabel}>
          {funders.logos.map((m) => (
            <a key={m.name} className="proof-mark" href={m.href} target="_blank" rel="noreferrer">
              {m.logo && <Image src={m.logo} alt="" width={22} height={22} />}
              <span>{m.name}</span>
            </a>
          ))}
        </div>

      </div>

      {/* outside the centred column so the strip can run the full viewport */}
      {funders.quotes.length > 0 && <QuoteMarquee quotes={funders.quotes} />}

      <div className="wrap center">
        <div className="wall-community">
          <span className="avatars">
            {funders.community.members.map((m) => (
              <span className="avatar" key={m.name} title={m.name}>
                <Image src={m.photo} alt={m.name} width={34} height={34} />
              </span>
            ))}
          </span>
          <Image src={funders.community.slackLogo} alt="Slack" width={22} height={22} style={{ width: 22, height: 22 }} />
          <span className="community-line">{funders.community.line}</span>
        </div>

        <div className="funders-cta">
          <a href="#join" className="btn btn-terra btn-big">
            {funders.community.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
