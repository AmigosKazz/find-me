"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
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
type Snapshot = { theme: ThemeConfig; profileType: ProfileType };

const SECTIONS: { id: SectionId; label: string; icon: ReactNode }[] = [
  { id: "theme", label: "Theme", icon: <IconTheme /> },
  { id: "wallpaper", label: "Wallpaper", icon: <IconWallpaper /> },
  { id: "buttons", label: "Buttons", icon: <IconButtons /> },
  { id: "text", label: "Text", icon: <IconText /> },
  { id: "colors", label: "Colors", icon: <IconColors /> },
  { id: "footer", label: "Footer", icon: <IconFooter /> },
];

export default function DesignPage() {
  const { user, setUser, setHeaderActions } = useAdmin();

  const initial: Snapshot = {
    theme: user.theme ?? {},
    profileType: user.profileType ?? "classic",
  };
  const [past, setPast] = useState<Snapshot[]>([]);
  const [present, setPresent] = useState<Snapshot>(initial);
  const [future, setFuture] = useState<Snapshot[]>([]);
  const [savedSnap, setSavedSnap] = useState<Snapshot>(initial);

  const [section, setSection] = useState<SectionId>("theme");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { theme, profileType } = present;
  const canUndo = past.length > 0;
  const canRedo = future.length > 0;
  const dirty = JSON.stringify(present) !== JSON.stringify(savedSnap);

  const commit = useCallback((next: Snapshot) => {
    setPast((p) => [...p, present]);
    setPresent(next);
    setFuture([]);
  }, [present]);

  const patch = useCallback(
    (next: Partial<ThemeConfig>) =>
      commit({ ...present, theme: { ...present.theme, ...next } }),
    [commit, present],
  );
  const selectPreset = useCallback(
    (id: string) => commit({ ...present, theme: { preset: id } }),
    [commit, present],
  );
  const selectTemplate = useCallback(
    (id: ProfileType) => commit({ ...present, profileType: id }),
    [commit, present],
  );

  const undo = useCallback(() => {
    if (past.length === 0) return;
    const prev = past[past.length - 1];
    setFuture((f) => [present, ...f]);
    setPresent(prev);
    setPast((p) => p.slice(0, -1));
  }, [past, present]);

  const redo = useCallback(() => {
    if (future.length === 0) return;
    const next = future[0];
    setPast((p) => [...p, present]);
    setPresent(next);
    setFuture((f) => f.slice(1));
  }, [future, present]);

  const save = useCallback(async () => {
    setSaving(true);
    setError(null);
    try {
      const updated = await api.updateProfile({ theme, profileType });
      setUser(updated);
      setSavedSnap(present);
    } catch (err) {
      setError(err instanceof ApiError ? err.body.message || "Could not save" : "Network error");
    } finally {
      setSaving(false);
    }
  }, [theme, profileType, present, setUser]);

  // Publish the toolbar (undo / redo / status / Save) into the top navbar.
  const toolbar = useMemo(
    () => (
      <div className="flex items-center gap-1.5">
        <IconButton label="Undo" disabled={!canUndo} onClick={undo}>
          <IconUndo />
        </IconButton>
        <IconButton label="Redo" disabled={!canRedo} onClick={redo}>
          <IconRedo />
        </IconButton>
        <span className="mx-2 hidden text-xs font-semibold text-ink-soft sm:inline">
          {saving ? "Saving…" : dirty ? "Unsaved changes" : "All changes saved"}
        </span>
        <button
          type="button"
          onClick={save}
          disabled={!dirty || saving}
          className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white transition-transform hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {saving ? "Saving…" : "Save"}
        </button>
      </div>
    ),
    [canUndo, canRedo, dirty, saving, undo, redo, save],
  );

  useEffect(() => {
    setHeaderActions(toolbar);
    return () => setHeaderActions(null);
  }, [toolbar, setHeaderActions]);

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
  }, [section, theme, patch, selectPreset]);

  return (
    <div className="flex flex-1 flex-col lg:h-[calc(100dvh-65px)] lg:flex-row lg:overflow-hidden">
      {/* Left: controls (scrolls) */}
      <div className="flex flex-1 flex-col gap-6 overflow-y-auto px-6 py-8 lg:px-10">
        {error && <p role="alert" className="text-xs font-semibold text-coral">{error}</p>}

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
                  onClick={() => selectTemplate(tpl.id)}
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

      {/* Right: live preview fills the panel */}
      <div className="border-t border-ink/10 bg-cream-2/40 lg:w-[440px] lg:shrink-0 lg:border-l lg:border-t-0">
        <div className="flex h-full items-center justify-center px-6 py-8">
          <PhonePreview user={user} theme={theme} profileType={profileType} />
        </div>
      </div>
    </div>
  );
}

// -------- navbar toolbar bits --------

function IconButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="grid size-9 place-items-center rounded-full text-ink-soft transition-colors hover:bg-ink/5 hover:text-ink disabled:cursor-not-allowed disabled:opacity-30 [&>svg]:size-[18px]"
    >
      {children}
    </button>
  );
}

function IconUndo() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 14 4 9l5-5" />
      <path d="M4 9h11a5 5 0 0 1 0 10h-1" />
    </svg>
  );
}
function IconRedo() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m15 14 5-5-5-5" />
      <path d="M20 9H9a5 5 0 0 0 0 10h1" />
    </svg>
  );
}

// -------- section icons --------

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
