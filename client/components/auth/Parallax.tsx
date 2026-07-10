"use client";

import { useRef, type ReactNode } from "react";

export function ParallaxPanel({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const py = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--px", px.toFixed(3));
      el.style.setProperty("--py", py.toFixed(3));
    });
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className={`relative size-full overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
}

export function Layer({
  depth,
  float,
  delay = 0,
  className = "",
  children,
}: {
  depth: number;
  float?: string;
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`absolute ${className}`}
      style={{
        transform: `translate3d(calc(var(--px, 0) * ${depth}px), calc(var(--py, 0) * ${depth}px), 0)`,
        transition: "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      <div className={float} style={{ animationDelay: `${delay}s` }}>
        {children}
      </div>
    </div>
  );
}
