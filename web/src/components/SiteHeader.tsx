"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { brand, nav } from "@/content/site";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <div className="nav">
        <Link href="/" className="mark">
          {brand.name}
        </Link>
        <nav className="nav-links" aria-label="Primary">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/#join" className="btn btn-ink nav-cta">
          Join the community
        </Link>
      </div>
    </header>
  );
}
