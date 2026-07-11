"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Magnetic from "@/components/ui/Magnetic";
import LogoMark from "@/components/ui/LogoMark";

const links = [
  { label: "Product", href: "/#showcase" },
  { label: "Features", href: "/#features" },
  { label: "Templates", href: "/#templates" },
  { label: "Creators", href: "/#creators" },
  { label: "FAQ", href: "/#faq" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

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
                className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-ink hover:text-white"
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
              className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-cream transition-transform duration-300 hover:scale-105 active:scale-95 sm:px-5"
            >
              <span className="hidden sm:inline">Claim your page</span>
              <span className="sm:hidden">Claim</span>
              <span aria-hidden>→</span>
            </Link>
          </Magnetic>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid size-11 place-items-center rounded-full text-ink transition-colors hover:bg-ink/5 md:hidden"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
              {open ? (
                <path d="M18 6 6 18M6 6l12 12" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* mobile menu */}
      <div
        id="mobile-menu"
        className={`md:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        {/* scrim */}
        <button
          type="button"
          aria-hidden={!open}
          tabIndex={-1}
          onClick={() => setOpen(false)}
          className={`fixed inset-0 -z-10 bg-ink/20 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`mx-auto mt-2 max-w-4xl origin-top rounded-3xl border border-white/60 bg-white/90 p-2 shadow-pop backdrop-blur-md transition-all duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
            open ? "scale-100 opacity-100" : "pointer-events-none -translate-y-2 scale-95 opacity-0"
          }`}
        >
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-semibold text-ink transition-colors hover:bg-ink/5"
                >
                  {l.label}
                  <span aria-hidden className="text-ink-soft">→</span>
                </a>
              </li>
            ))}
          </ul>
          <Link
            href="/login"
            onClick={() => setOpen(false)}
            className="mt-1 flex items-center justify-center rounded-2xl bg-cream-2 px-4 py-3.5 text-base font-semibold text-ink transition-colors hover:bg-ink/5"
          >
            Log in
          </Link>
        </div>
      </div>
    </header>
  );
}
