"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { brand, nav } from "@/content/site";
import ThemeToggle from "@/components/ThemeToggle";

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
        <div className="nav-right">
          <ThemeToggle />
          <Link href="/#join" className="btn btn-ink">
            Join the community
          </Link>
        </div>
      </div>
    </header>
  );
}
