import type { ReactNode } from "react";

/* Emphasized word treatment: a solid, rounded highlight marker with white text.
   Mature (no gradient), readable on every section background. */
export default function Mark({
  children,
  className = "",
  bg = "bg-primary shadow-primary/60",
  text = "text-white",
}: {
  children: ReactNode;
  className?: string;
  bg?: string;
  text?: string;
}) {
  return (
    <span className={`relative isolate mx-[0.14em] inline-block whitespace-nowrap ${className}`}>
      <span
        aria-hidden
        className={`absolute -left-[0.04em] -right-[0.04em] bottom-[0.04em] top-[0.06em] -z-10 -rotate-[1.6deg] rounded-[0.22em] shadow-[0_16px_34px_-16px] ${bg}`}
      />
      <span className={`relative px-[0.2em] ${text}`}>{children}</span>
    </span>
  );
}
