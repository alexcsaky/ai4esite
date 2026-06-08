import { brand, nav } from "@/content/site";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="nav">
        <div className="nav-left">
          <span className="mark">{brand.name}</span>
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </div>
        <a href="#join" className="btn btn-ink">
          Join the community
        </a>
      </div>
    </header>
  );
}
