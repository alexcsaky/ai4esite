import { nav } from "@/content/site";

export default function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <nav className="flex items-center gap-7 md:gap-9">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hidden text-sm text-ink/70 transition-colors hover:text-ink md:inline"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#join"
          className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-terracotta"
        >
          Join the community
        </a>
      </div>
    </header>
  );
}
