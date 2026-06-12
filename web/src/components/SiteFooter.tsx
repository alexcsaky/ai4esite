import Image from "next/image";
import Link from "next/link";
import { nav, footer } from "@/content/site";
import { emphasise } from "@/lib/emphasis";
import { dims } from "@/lib/sketch-dims";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="foot-wrap">
        <div className="foot-main">
          <p className="foot-sign">{emphasise(footer.signoff)}</p>
          <Image
            className="foot-doodle"
            src="/sketches/spot/footer.png"
            alt=""
            {...dims("/sketches/spot/footer.png")}
            sizes="108px"
          />
        </div>
        <div className="foot-meta">
          <p className="foot-colophon">{footer.colophon}</p>
          <nav className="foot-links" aria-label="Footer">
            {[...nav, ...footer.links].map((l) => (
              <Link key={l.label} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
