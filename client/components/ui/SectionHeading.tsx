import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function SectionHeading({
  title,
  sub,
  align = "center",
}: {
  title: ReactNode;
  sub?: string;
  align?: "center" | "left";
}) {
  const alignCls = align === "center" ? "items-center text-center" : "items-start text-left";
  return (
    <div className={`flex flex-col gap-5 ${alignCls}`}>
      <Reveal delay={80}>
        <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
          {title}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={160}>
          <p className="max-w-xl text-lg text-ink-soft text-balance">{sub}</p>
        </Reveal>
      )}
    </div>
  );
}
