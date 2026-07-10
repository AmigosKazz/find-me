import Link from "next/link";
import type { ReactNode } from "react";
import LogoMark from "@/components/ui/LogoMark";

export default function AuthShell({
  children,
  panel,
  alt,
}: {
  children: ReactNode;
  panel: ReactNode;
  alt: { text: string; label: string; href: string };
}) {
  return (
    <div className="grid min-h-svh lg:grid-cols-[minmax(0,46%)_1fr]">
      <div className="relative flex flex-col px-6 py-6 sm:px-12">
        <header className="flex items-center justify-between">
          <Link
            href="/"
            className="group flex items-center gap-1.5 font-logo text-lg font-bold tracking-tight text-ink"
          >
            <LogoMark className="size-[1.05em] transition-transform duration-500 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-0.5 group-hover:-rotate-12" />
            find-me
          </Link>
          <p className="hidden text-sm font-medium text-ink-soft sm:block">
            {alt.text}{" "}
            <Link
              href={alt.href}
              className="font-semibold text-ink underline decoration-coral decoration-2 underline-offset-4 transition-colors hover:text-coral"
            >
              {alt.label}
            </Link>
          </p>
        </header>

        <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
          {children}
        </main>

        <footer className="flex items-center justify-between text-xs font-medium text-ink-soft/70">
          <p>© {new Date().getFullYear()} find-me</p>
          <div className="flex gap-4">
            <a href="#" className="transition-colors hover:text-ink">Privacy</a>
            <a href="#" className="transition-colors hover:text-ink">Terms</a>
            <a href="#" className="transition-colors hover:text-ink">Help</a>
          </div>
        </footer>
      </div>

      <aside className="relative m-3 ml-0 hidden overflow-hidden rounded-[2.5rem] lg:block">
        {panel}
      </aside>
    </div>
  );
}
