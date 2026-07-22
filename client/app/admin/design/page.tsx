"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { useAdmin } from "../AdminContext";
import { api, ApiError } from "@/lib/api";
import { type ThemeConfig } from "@/lib/theme";
import { TEMPLATES, type ProfileType } from "@/lib/templates";
import PhonePreview from "@/components/admin/design/PhonePreview";
import {
  ButtonsPanel,
  ColorsPanel,
  FooterPanel,
  TextPanel,
  ThemePanel,
  WallpaperPanel,
} from "@/components/admin/design/panels";

type SectionId = "theme" | "wallpaper" | "buttons" | "text" | "colors" | "footer";

const SECTIONS: { id: SectionId; label: string; icon: ReactNode }[] = [
  { id: "theme", label: "Theme", icon: <IconTheme /> },
  { id: "wallpaper", label: "Wallpaper", icon: <IconWallpaper /> },
  { id: "buttons", label: "Buttons", icon: <IconButtons /> },
  { id: "text", label: "Text", icon: <IconText /> },
  { id: "colors", label: "Colors", icon: <IconColors /> },
  { id: "footer", label: "Footer", icon: <IconFooter /> },
];

export default function DesignPage() {
  const { user, setUser } = useAdmin();
  const [theme, setTheme] = useState<ThemeConfig>(user.theme ?? {});
  const [profileType, setProfileType] = useState<ProfileType>(user.profileType ?? "classic");
  const [section, setSection] = useState<SectionId>("theme");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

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

  const panel = useMemo(() => {
    switch (section) {
      case "wallpaper":
        return <WallpaperPanel theme={theme} patch={patch} />;
      case "buttons":
        return <ButtonsPanel theme={theme} patch={patch} />;
      case "text":
        return <TextPanel theme={theme} patch={patch} />;
      case "colors":
        return <ColorsPanel theme={theme} patch={patch} />;
      case "footer":
        return <FooterPanel theme={theme} patch={patch} />;
      case "theme":
      default:
        return <ThemePanel theme={theme} onSelect={selectPreset} />;
    }
  }, [section, theme]);

  return (
    <div className="flex flex-1 flex-col">
      {/* Header */}
      <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-ink/5 bg-cream/80 px-6 py-4 backdrop-blur lg:px-10">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">Design</h1>
          <p className="mt-0.5 text-sm text-ink-soft">Customize your public page.</p>
        </div>
        <div className="flex items-center gap-3">
          {saved && !dirty && <span className="text-xs font-semibold text-mint">Saved ✓</span>}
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

      {error && (
        <p role="alert" className="mx-6 mt-4 text-xs font-semibold text-coral lg:mx-10">
          {error}
        </p>
      )}

      <div className="flex flex-1 flex-col gap-8 px-6 py-8 lg:flex-row lg:gap-10 lg:px-10">
        {/* Left: nav + panels */}
        <div className="flex flex-1 flex-col gap-6">
          {/* Template picker */}
          <section>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-ink-soft/60">
              Page template
            </p>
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
                      className="grid h-12 w-full place-items-center text-lg text-white/90"
                      style={{ background: tpl.swatch }}
                    >
                      <span aria-hidden>{tpl.icon}</span>
                    </div>
                    <div className="px-3 py-1.5">
                      <p className="text-xs font-bold text-ink">{tpl.label}</p>
                    </div>
                  </button>
                );
              })}
            </div>
            {profileType !== "classic" && (
              <p className="mt-3 rounded-xl bg-sun/20 px-4 py-2.5 text-xs font-medium leading-relaxed text-ink">
                Theme colors &amp; fonts style the Classic layout. The{" "}
                {TEMPLATES.find((x) => x.id === profileType)?.label} template uses its own curated
                look — add its content from the{" "}
                <Link
                  href="/admin/links"
                  className="font-bold underline decoration-coral decoration-2 underline-offset-2"
                >
                  Links
                </Link>{" "}
                tab.
              </p>
            )}
          </section>

          {/* Section tabs */}
          <nav className="flex flex-wrap gap-2">
            {SECTIONS.map((s) => {
              const active = section === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSection(s.id)}
                  aria-pressed={active}
                  className={`flex items-center gap-2 rounded-xl border-2 px-3.5 py-2 text-sm font-semibold transition-all ${
                    active
                      ? "border-ink bg-white shadow-sm"
                      : "border-ink/10 bg-white/60 text-ink-soft hover:border-ink/25"
                  }`}
                >
                  <span className="[&>svg]:size-4">{s.icon}</span>
                  {s.label}
                </button>
              );
            })}
          </nav>

          {/* Active panel */}
          <div className="rounded-3xl border border-ink/10 bg-white/70 p-6">{panel}</div>
        </div>

        {/* Right: live preview */}
        <div className="lg:w-[330px] lg:shrink-0">
          <div className="lg:sticky lg:top-28">
            <PhonePreview user={user} theme={theme} profileType={profileType} />
          </div>
        </div>
      </div>
    </div>
  );
}

// -------- inline icons (stroke, inherit currentColor) --------

function IconTheme() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3v18M3 12h18" />
    </svg>
  );
}
function IconWallpaper() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <path d="m3 15 5-4 4 3 3-2 6 4" />
      <circle cx="8.5" cy="8.5" r="1.3" />
    </svg>
  );
}
function IconButtons() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="6" width="18" height="5" rx="2.5" />
      <rect x="3" y="14" width="18" height="5" rx="2.5" />
    </svg>
  );
}
function IconText() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M5 6h14M12 6v13M9 19h6" />
    </svg>
  );
}
function IconColors() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 3a9 9 0 1 0 0 18h1.5a2 2 0 0 0 1.6-3.2 2 2 0 0 1 1.6-3.2H19a2 2 0 0 0 2-2A9 9 0 0 0 12 3Z" />
      <circle cx="7.5" cy="11" r="1" fill="currentColor" />
      <circle cx="12" cy="8" r="1" fill="currentColor" />
      <circle cx="16" cy="10" r="1" fill="currentColor" />
    </svg>
  );
}
function IconFooter() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 15h18" />
    </svg>
  );
}
