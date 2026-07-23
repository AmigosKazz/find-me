"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-ink">{label}</p>
        {hint && <p className="mt-0.5 text-xs text-ink-soft">{hint}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

export function FieldBlock({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="py-3.5">
      <p className="text-sm font-semibold text-ink">{label}</p>
      {hint && <p className="mt-0.5 text-xs text-ink-soft">{hint}</p>}
      <div className="mt-3">{children}</div>
    </div>
  );
}

/** Hex color swatch + native picker, mirrors Linktree's color rows. */
export function ColorField({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const [text, setText] = useState(value);
  // Resync the editable hex when the value changes upstream (preset swap, picker).
  const [lastValue, setLastValue] = useState(value);
  if (value !== lastValue) {
    setLastValue(value);
    setText(value);
  }

  function commit(v: string) {
    const hex = v.startsWith("#") ? v : `#${v}`;
    if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(hex)) onChange(hex);
  }

  return (
    <Field label={label} hint={hint}>
      <label className="flex cursor-pointer items-center gap-2 rounded-full border border-ink/10 bg-white py-1.5 pl-1.5 pr-3 shadow-sm transition-colors hover:border-ink/25">
        <span
          className="size-8 rounded-full ring-1 ring-inset ring-black/10"
          style={{ background: value }}
        />
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={(e) => commit(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && commit((e.target as HTMLInputElement).value)}
          spellCheck={false}
          className="w-[74px] bg-transparent font-mono text-xs uppercase text-ink-soft outline-none"
          aria-label={`${label} hex`}
        />
        <input
          type="color"
          value={/^#[0-9a-fA-F]{6}$/.test(value) ? value : "#000000"}
          onChange={(e) => onChange(e.target.value)}
          className="sr-only"
          aria-label={`${label} picker`}
        />
      </label>
    </Field>
  );
}

/** Labeled range slider returning a 0–1 value, shown as a percentage. */
export function Slider({
  label,
  hint,
  value,
  onChange,
  min = 0,
  max = 1,
  step = 0.01,
}: {
  label: string;
  hint?: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
}) {
  return (
    <div className="py-3.5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-ink">{label}</p>
        <span className="font-mono text-xs text-ink-soft">{Math.round(value * 100)}%</span>
      </div>
      {hint && <p className="mt-0.5 text-xs text-ink-soft">{hint}</p>}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-ink/10 accent-ink"
        aria-label={label}
      />
    </div>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full p-0 transition-colors duration-200 ${
        checked ? "bg-ink" : "bg-ink/15"
      }`}
    >
      <span
        className={`absolute left-0 top-0.5 size-5 rounded-full bg-white shadow transition-transform duration-200 ${
          checked ? "translate-x-[22px]" : "translate-x-0.5"
        }`}
      />
    </button>
  );
}

export type Option<T extends string> = {
  id: T;
  label: string;
  preview?: ReactNode;
};

/** Card grid of visual choices (button style, wallpaper style, corners…). */
export function OptionCards<T extends string>({
  options,
  value,
  onChange,
  columns = 3,
}: {
  options: Option<T>[];
  value: T;
  onChange: (v: T) => void;
  columns?: number;
}) {
  return (
    <div className="grid gap-2.5" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
      {options.map((o) => {
        const selected = value === o.id;
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(o.id)}
            className={`flex flex-col items-center gap-2 rounded-2xl border-2 bg-white p-2.5 transition-all ${
              selected ? "border-ink shadow-card" : "border-ink/10 hover:border-ink/30"
            }`}
          >
            {o.preview && (
              <span className="grid h-11 w-full place-items-center overflow-hidden rounded-lg bg-cream-2/60">
                {o.preview}
              </span>
            )}
            <span className="text-[12px] font-semibold text-ink">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/** Compact pill segmented control (button shadow, corner roundness…). */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: Option<T>[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
          className={`flex items-center gap-2 rounded-xl border-2 px-3.5 py-2 text-xs font-semibold transition-all ${
            value === o.id ? "border-ink bg-white shadow-sm" : "border-ink/10 bg-white/60 hover:border-ink/25"
          }`}
        >
          {o.preview}
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** Text/url input styled to match the admin. */
export function TextInput({
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-xl border border-ink/10 bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-ink"
    />
  );
}

/** Click-outside dropdown used by the font picker. */
export function Dropdown({
  trigger,
  children,
  align = "left",
  width = "min(320px, 90vw)",
}: {
  trigger: (open: boolean) => ReactNode;
  children: (close: () => void) => ReactNode;
  align?: "left" | "right";
  width?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onDoc(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={() => setOpen((v) => !v)} className="w-full">
        {trigger(open)}
      </button>
      {open && (
        <div
          className="absolute z-30 mt-2 max-h-[320px] overflow-y-auto rounded-2xl border border-ink/10 bg-white p-1.5 shadow-pop"
          style={{ width, [align]: 0 }}
        >
          {children(() => setOpen(false))}
        </div>
      )}
    </div>
  );
}
