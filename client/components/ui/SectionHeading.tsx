import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function SectionHeading({
  title,
  sub,
  align = "center",
  tone = "light",
}: {
  title: ReactNode;
  sub?: string;
  align?: "center" | "left";
  tone?: "light" | "dark";
}) {
  const alignCls = align === "center" ? "items-center text-center" : "items-start text-left";
  const titleCls = tone === "dark" ? "text-white" : "text-ink";
  const subCls = tone === "dark" ? "text-white/75" : "text-ink-soft";
  return (
    <div className={`flex flex-col gap-5 ${alignCls}`}>
      <Reveal delay={80}>
        <h2 className={`font-title text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl ${titleCls}`}>
          {title}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={160}>
          <p className={`max-w-xl text-lg text-balance ${subCls}`}>{sub}</p>
        </Reveal>
      )}
    </div>
  );
}
