import { brand, nav } from "@/content/site";

export default function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-tight text-paper"
        >
          {brand.name}
        </a>

        <nav className="flex items-center gap-7 md:gap-9">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hidden text-sm text-paper/75 transition-colors hover:text-paper md:inline"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#join"
            className="rounded-full bg-paper px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-honey"
          >
            Join the community
          </a>
        </nav>
      </div>
    </header>
  );
}
