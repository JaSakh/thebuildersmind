"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

const nav = [
  { href: "/episodes/", label: "Episodes" },
  { href: "/founders/", label: "Founders" },
  { href: "/sponsor/", label: "Sponsor" },
  { href: "/about/", label: "About" },
];

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
      <span className="logo-mark grid h-8 w-8 place-items-center rounded-full bg-white text-lg font-black text-brand">
        b.
      </span>
      <span className="whitespace-nowrap">{site.name}</span>
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const active = (href: string) => (path.startsWith(href) ? true : undefined);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/80 backdrop-blur transition-[background-color,box-shadow] duration-300">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 md:h-16">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm text-mute md:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} data-active={active(n.href)} className="nav-link hover:text-ink">
              {n.label}
            </Link>
          ))}
        </nav>
        <Link href="/apply/" className="btn btn-primary !px-3.5 !py-2 text-sm">
          <span className="sm:hidden">Apply</span>
          <span className="hidden sm:inline">Demo on the show</span>
        </Link>
      </div>
      <nav aria-label="Mobile" className="flex gap-2 overflow-x-auto border-t border-line/70 px-3 text-sm text-mute md:hidden">
        {nav.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            data-active={active(n.href)}
            className="nav-link inline-flex min-h-[44px] shrink-0 items-center px-2.5 hover:text-ink"
          >
            {n.label}
          </Link>
        ))}
      </nav>
      <div className="scroll-progress" aria-hidden />
    </header>
  );
}
