import type { ReactNode } from "react";

/* Emphasized word treatment: a solid, rounded highlight marker with white text.
   Mature (no gradient), readable on every section background. */
export default function Mark({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={`relative isolate inline-block whitespace-nowrap ${className}`}>
      <span
        aria-hidden
        className="absolute -left-[0.12em] -right-[0.12em] bottom-[0.04em] top-[0.06em] -z-10 -rotate-[1.6deg] rounded-[0.24em] bg-primary shadow-[0_14px_30px_-14px] shadow-primary/60"
      />
      <span className="relative px-[0.05em] text-white">{children}</span>
    </span>
  );
}
