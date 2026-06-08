import Image from "next/image";
import { brand, nav, footer } from "@/content/site";

export default function SiteFooter() {
  return (
    <footer id="resources" className="site-footer">
      <div className="foot-wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <div className="mark">{brand.name}</div>
            <p className="foot-tag">{footer.tagline}</p>
          </div>
          <div className="foot-col">
            <div className="foot-h">Explore</div>
            {nav.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </div>
          <div className="foot-col">
            <div className="foot-h">More</div>
            {footer.links.map((l) => (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            ))}
          </div>
          <Image
            className="foot-doodle"
            src="/sketches/spot/footer.png"
            alt=""
            width={1024}
            height={1024}
            sizes="112px"
          />
        </div>
      </div>
      <div className="smallprint">{footer.smallprint}</div>
    </footer>
  );
}
