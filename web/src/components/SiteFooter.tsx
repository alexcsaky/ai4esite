import Image from "next/image";
import Link from "next/link";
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
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
          </div>
          <div className="foot-col">
            <div className="foot-h">More</div>
            {footer.links.map((l) => (
              <Link key={l.label} href={l.href}>
                {l.label}
              </Link>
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
