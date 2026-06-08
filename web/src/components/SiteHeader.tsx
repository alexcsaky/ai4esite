"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { brand, nav } from "@/content/site";

export default function SiteHeader({ overlayDark = false }: { overlayDark?: boolean }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cls = [
    "site-header",
    scrolled ? "scrolled" : "",
    overlayDark && !scrolled ? "over-dark" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={cls}>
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
