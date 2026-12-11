"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

const nav = [
  { href: "/", label: "Home", exact: true },
  { href: "/episodes/", label: "Episodes" },
  { href: "/tutorials/", label: "Tutorials" },
  { href: "/guides/", label: "Guides" },
  { href: "/founders/", label: "Founders" },
  { href: "/sponsor/", label: "Sponsor" },
  { href: "/about/", label: "About" },
];

export function LogoMark({ size = "md" }: { size?: "sm" | "md" }) {
  const px = size === "sm" ? 28 : 34;
  const dim = size === "sm" ? "h-7 w-7" : "h-[34px] w-[34px]";
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={`${process.env.NEXT_PUBLIC_BASE_PATH}/logo.png`}
      alt=""
      width={px}
      height={px}
      className={`shrink-0 rounded-full object-cover transition-transform duration-200 group-hover:scale-105 ${dim}`}
    />
  );
}

export function Logo() {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5 text-ink">
      <LogoMark />
      <span className="font-editorial whitespace-nowrap text-lg font-bold tracking-tight">{site.name}</span>
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const isActive = (href: string, exact?: boolean) => (exact ? path === "/" : path.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      {/* Tier 1: Publication masthead */}
      <div className="border-b border-line/70">
        <div className="mx-auto grid h-14 max-w-[1160px] grid-cols-[auto_1fr_auto] items-center gap-3 px-5 md:h-16">
          <Link href="/" aria-label={site.name} className="group inline-flex items-center">
            <LogoMark />
          </Link>

          <Link
            href="/"
            className="font-editorial justify-self-center truncate text-lg font-bold tracking-tight text-ink sm:text-xl md:text-2xl"
          >
            {site.name}
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              href="/episodes/#search"
              aria-label="Search episodes"
              className="inline-grid h-10 w-10 place-items-center rounded-lg text-mute transition-colors hover:bg-panel hover:text-ink"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </Link>
            <Link href="/apply/" className="btn btn-primary min-h-[38px] !px-3.5 !py-2 text-xs sm:text-sm">
              <span className="sm:hidden">Apply</span>
              <span className="hidden sm:inline">Apply to demo</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Tier 2: Centered publication navigation tabs */}
      <nav aria-label="Primary" className="mx-auto flex max-w-[1160px] items-center gap-3 overflow-x-auto px-4 sm:justify-center sm:gap-2 sm:px-5">
        {nav.map((n) => {
          const active = isActive(n.href, n.exact);
          return (
            <Link
              key={n.href}
              href={n.href}
              aria-current={active ? "page" : undefined}
              className={`relative inline-flex min-h-[44px] shrink-0 items-center px-1.5 text-[13px] transition-colors sm:px-3 sm:text-sm ${
                active ? "font-semibold text-ink" : "font-medium text-mute hover:text-ink"
              }`}
            >
              {n.label}
              {active && (
                <span aria-hidden="true" className="absolute inset-x-1.5 bottom-0 h-[2px] rounded-full bg-brand sm:inset-x-3" />
              )}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
