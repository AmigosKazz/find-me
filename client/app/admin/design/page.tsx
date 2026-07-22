"use client";

import { useMemo, useState } from "react";
import { useAdmin } from "../AdminContext";
import { api, ApiError } from "@/lib/api";
import { NETWORKS } from "@/components/admin/socialNetworks";
import {
  PRESETS,
  buttonStyle,
  getPreset,
  resolveTheme,
  type ButtonFill,
  type ButtonShape,
  type FontFamily,
  type ThemeConfig,
} from "@/lib/theme";
import { TEMPLATES, type ProfileType } from "@/lib/templates";

const SHAPES: { id: ButtonShape; label: string }[] = [
  { id: "rounded", label: "Rounded" },
  { id: "pill", label: "Pill" },
  { id: "square", label: "Sharp" },
];
const FILLS: { id: ButtonFill; label: string }[] = [
  { id: "solid", label: "Solid" },
  { id: "outline", label: "Outline" },
  { id: "soft", label: "Soft" },
];
const FONTS: { id: FontFamily; label: string }[] = [
  { id: "sans", label: "Sans" },
  { id: "serif", label: "Serif" },
  { id: "rounded", label: "Rounded" },
  { id: "mono", label: "Mono" },
];

export default function DesignPage() {
  const { user, setUser } = useAdmin();
  const [theme, setTheme] = useState<ThemeConfig>(user.theme ?? {});
  const [profileType, setProfileType] = useState<ProfileType>(user.profileType ?? "classic");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const t = useMemo(() => resolveTheme(theme), [theme]);
  const preset = getPreset(theme.preset);
  const dirty =
    JSON.stringify(theme) !== JSON.stringify(user.theme ?? {}) ||
    profileType !== (user.profileType ?? "classic");

  function patch(next: Partial<ThemeConfig>) {
    setTheme((prev) => ({ ...prev, ...next }));
    setSaved(false);
  }

  function selectPreset(id: string) {
    setTheme({ preset: id });
    setSaved(false);
  }

  async function save() {
    setSaving(true);
    setError(null);
    try {
      const updated = await api.updateProfile({ theme, profileType });
      setUser(updated);
      setSaved(true);
    } catch (err) {
      setError(err instanceof ApiError ? err.body.message || "Could not save" : "Network error");
    } finally {
      setSaving(false);
    }
  }

  const name = user.displayName || `@${user.username}`;
  const initial = (user.displayName || user.username).charAt(0).toUpperCase();
  const socialEntries = NETWORKS
    .map((n) => ({ n, value: user.socials?.[n.id] }))
    .filter((e): e is { n: (typeof NETWORKS)[number]; value: string } => Boolean(e.value));
  const sampleLinks = ["My website", "Latest project", "Get in touch"];

  return (
    <div className="flex flex-1 flex-col gap-6 px-6 py-8 lg:flex-row lg:gap-10 lg:px-10">
      {/* Controls */}
      <div className="flex-1">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-ink">Design</h1>
            <p className="mt-1 text-sm text-ink-soft">Pick a theme, then fine-tune it.</p>
          </div>
          <div className="flex items-center gap-3">
            {saved && !dirty && <span className="text-xs font-semibold text-mint">Saved</span>}
            <button
              type="button"
              onClick={save}
              disabled={!dirty || saving}
              className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {saving ? "Saving…" : "Save changes"}
            </button>
          </div>
        </div>

        {error && <p role="alert" className="mb-4 text-xs font-semibold text-coral">{error}</p>}

        {/* Page template */}
        <Section title="Page template">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {TEMPLATES.map((tpl) => {
              const selected = profileType === tpl.id;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => {
                    setProfileType(tpl.id);
                    setSaved(false);
                  }}
                  aria-pressed={selected}
                  className={`overflow-hidden rounded-2xl border-2 text-left transition-all ${
                    selected ? "border-ink shadow-card" : "border-transparent hover:border-ink/15"
                  }`}
                >
                  <div
                    className="grid h-14 w-full place-items-center text-lg text-white/90"
                    style={{ background: tpl.swatch }}
                  >
                    <span aria-hidden>{tpl.icon}</span>
                  </div>
                  <div className="px-3 py-2">
                    <p className="text-xs font-bold text-ink">{tpl.label}</p>
                    <p className="mt-0.5 line-clamp-2 text-[10.5px] leading-snug text-ink-soft">
                      {tpl.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
          {profileType !== "classic" && (
            <p className="mt-3 rounded-xl bg-sun/20 px-4 py-2.5 text-xs font-medium leading-relaxed text-ink">
              The live preview below shows the Classic layout. Save, then open{" "}
              <a
                href={`/${user.username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline decoration-coral decoration-2 underline-offset-2"
              >
                your public page
              </a>{" "}
              to see the {TEMPLATES.find((x) => x.id === profileType)?.label} template.
            </p>
          )}
        </Section>

        {/* Presets */}
        <Section title="Theme">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {PRESETS.map((p) => {
              const selected = preset.id === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => selectPreset(p.id)}
                  className={`overflow-hidden rounded-2xl border-2 text-left transition-all ${
                    selected ? "border-ink" : "border-transparent hover:border-ink/15"
                  }`}
                >
                  <div className="h-16 w-full" style={{ background: p.background }} />
                  <div className="px-3 py-2 text-xs font-bold text-ink">{p.label}</div>
                </button>
              );
            })}
          </div>
        </Section>

        {/* Background override */}
        <Section title="Background">
          <div className="flex flex-wrap gap-2">
            {(["gradient", "color", "image"] as const).map((type) => {
              const active = (theme.backgroundType ?? "gradient") === type;
              return (
                <Chip key={type} active={active} onClick={() => patch({ backgroundType: type })}>
                  {type === "gradient" ? "Preset" : type === "color" ? "Solid color" : "Image"}
                </Chip>
              );
            })}
          </div>
          {theme.backgroundType === "color" && (
            <ColorRow
              label="Color"
              value={theme.backgroundColor ?? "#fbf7f0"}
              onChange={(v) => patch({ backgroundColor: v })}
            />
          )}
          {theme.backgroundType === "image" && (
            <input
              type="url"
              placeholder="https://…/background.jpg"
              value={theme.backgroundImageUrl ?? ""}
              onChange={(e) => patch({ backgroundImageUrl: e.target.value })}
              className="mt-3 w-full rounded-xl border border-ink/10 bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-ink"
            />
          )}
        </Section>

        {/* Accent */}
        <Section title="Accent color">
          <ColorRow
            label="Buttons & highlights"
            value={t.accentColor.startsWith("#") ? t.accentColor : "#23203a"}
            onChange={(v) => patch({ accentColor: v })}
          />
        </Section>

        {/* Buttons */}
        <Section title="Buttons">
          <OptionRow
            options={SHAPES}
            value={theme.buttonShape ?? preset.buttonShape}
            onChange={(v) => patch({ buttonShape: v })}
          />
          <div className="h-3" />
          <OptionRow
            options={FILLS}
            value={theme.buttonFill ?? preset.buttonFill}
            onChange={(v) => patch({ buttonFill: v })}
          />
        </Section>

        {/* Font */}
        <Section title="Font">
          <OptionRow
            options={FONTS}
            value={theme.fontFamily ?? preset.fontFamily}
            onChange={(v) => patch({ fontFamily: v })}
          />
        </Section>
      </div>

      {/* Live preview */}
      <div className="lg:w-[340px] lg:shrink-0">
        <div className="lg:sticky lg:top-8">
          <p className="mb-3 text-center text-[11px] font-bold uppercase tracking-wider text-ink-soft/60">
            Live preview
          </p>
          <div className="mx-auto w-[300px] overflow-hidden rounded-[2.2rem] border-8 border-ink/90 shadow-pop">
            <div
              className="flex min-h-[560px] flex-col items-center px-6 py-10"
              style={{ background: t.background, fontFamily: t.fontFamily }}
            >
              <div
                className="grid size-20 place-items-center overflow-hidden rounded-full text-2xl font-bold ring-2 ring-white/25"
                style={{ background: t.dark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.06)", color: t.textColor }}
              >
                {user.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={user.avatarUrl} alt="" className="size-full object-cover" />
                ) : (
                  initial
                )}
              </div>
              <p className="mt-4 text-center text-base font-bold" style={{ color: t.textColor }}>
                {name}
              </p>
              {user.bio && (
                <p className="mt-1.5 text-center text-xs leading-relaxed" style={{ color: t.subTextColor }}>
                  {user.bio}
                </p>
              )}
              {socialEntries.length > 0 && (
                <div className="mt-3 flex items-center justify-center gap-2">
                  {socialEntries.map(({ n }) => (
                    <span
                      key={n.id}
                      className="grid size-8 place-items-center rounded-full [&>svg]:size-4"
                      style={{ background: t.dark ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.06)", color: t.textColor }}
                    >
                      {n.icon}
                    </span>
                  ))}
                </div>
              )}
              <div className="mt-6 flex w-full flex-col gap-3">
                {sampleLinks.map((label) => (
                  <div
                    key={label}
                    className="flex min-h-[46px] items-center justify-center px-4 text-center text-sm font-semibold"
                    style={buttonStyle(t)}
                  >
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-7">
      <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-ink-soft/60">{title}</p>
      {children}
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
        active ? "bg-ink text-cream" : "bg-ink/[0.06] text-ink-soft hover:bg-ink/10"
      }`}
    >
      {children}
    </button>
  );
}

function OptionRow<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <Chip key={o.id} active={value === o.id} onClick={() => onChange(o.id)}>
          {o.label}
        </Chip>
      ))}
    </div>
  );
}

function ColorRow({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="mt-3 flex items-center justify-between rounded-xl border border-ink/10 bg-white px-4 py-2.5">
      <span className="text-sm font-medium text-ink">{label}</span>
      <span className="flex items-center gap-2">
        <span className="text-xs font-mono text-ink-soft">{value}</span>
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="size-8 cursor-pointer rounded-lg border border-ink/10 bg-transparent"
        />
      </span>
    </label>
  );
}
