import Link from "next/link";
import { brand, nav } from "@/content/site";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="nav">
        <div className="nav-left">
          <Link href="/" className="mark">
            {brand.name}
          </Link>
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </div>
        <Link href="/#join" className="btn btn-ink">
          Join the community
        </Link>
      </div>
    </header>
  );
}
