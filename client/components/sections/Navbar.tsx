"use client";

import Link from "next/link";
import Magnetic from "@/components/ui/Magnetic";
import LogoMark from "@/components/ui/LogoMark";

const links = [
  { label: "Product", href: "#showcase" },
  { label: "Features", href: "#features" },
  { label: "Templates", href: "#templates" },
  { label: "Creators", href: "#creators" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav className="mx-auto flex max-w-4xl items-center justify-between gap-4 rounded-full border border-white/60 bg-white/70 py-2 pl-5 pr-2 shadow-card backdrop-blur-md [-webkit-backdrop-filter:blur(12px)]">
        <a href="#top" className="group flex items-center gap-1.5 font-logo text-lg font-bold tracking-tight text-ink">
          <LogoMark className="size-[1.05em] transition-transform duration-500 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-0.5 group-hover:-rotate-12" />
          find-me
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-white/80 hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1">
          <Link
            href="/login"
            className="hidden rounded-full px-3.5 py-2 text-sm font-semibold text-ink-soft transition-colors hover:text-ink sm:inline-block"
          >
            Log in
          </Link>
          <Magnetic strength={0.25}>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-cream transition-transform duration-300 hover:scale-105 active:scale-95"
            >
              Claim your page
              <span aria-hidden>→</span>
            </Link>
          </Magnetic>
        </div>
      </nav>
    </header>
  );
}
