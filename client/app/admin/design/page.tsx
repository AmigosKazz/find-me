"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { useAdmin } from "../AdminContext";
import { api, ApiError, toPublicLinks } from "@/lib/api";
import { getPreset, type ThemeConfig } from "@/lib/theme";
import { getFont } from "@/lib/fonts";
import { TEMPLATES, getTemplate, type ProfileType } from "@/lib/templates";
import PhonePreview from "@/components/admin/design/PhonePreview";
import {
  ButtonsPanel,
  ColorsPanel,
  FooterPanel,
  TextPanel,
  ThemePanel,
  WallpaperPanel,
} from "@/components/admin/design/panels";

type SectionId = "template" | "theme" | "wallpaper" | "buttons" | "text" | "colors" | "footer";
type View = "menu" | SectionId;
type Snapshot = { theme: ThemeConfig; profileType: ProfileType };

type MenuItem = { id: SectionId; label: string; icon: ReactNode; subtitle: (s: Snapshot) => string };

const GROUPS: { heading: string; items: MenuItem[] }[] = [
  {
    heading: "Layout",
    items: [
      {
        id: "template",
        label: "Page template",
        icon: <IconLayout />,
        subtitle: (s) => getTemplate(s.profileType).label,
      },
    ],
  },
  {
    heading: "Customize",
    items: [
      { id: "theme", label: "Themes", icon: <IconTheme />, subtitle: (s) => getPreset(s.theme.preset).label },
      { id: "wallpaper", label: "Wallpaper", icon: <IconWallpaper />, subtitle: (s) => cap(s.theme.backgroundType ?? getPreset(s.theme.preset).backgroundType) },
      { id: "buttons", label: "Buttons", icon: <IconButtons />, subtitle: (s) => cap(s.theme.buttonStyle ?? getPreset(s.theme.preset).buttonStyle) },
      { id: "text", label: "Text", icon: <IconText />, subtitle: (s) => getFont(s.theme.pageFont ?? getPreset(s.theme.preset).pageFont).label },
      { id: "colors", label: "Colors", icon: <IconColors />, subtitle: () => "Background, buttons, text…" },
      { id: "footer", label: "Footer", icon: <IconFooter />, subtitle: (s) => (s.theme.hideBadge ? "Badge hidden" : "Badge visible") },
    ],
  },
];

const TITLES: Record<SectionId, string> = {
  template: "Page template",
  theme: "Themes",
  wallpaper: "Wallpaper",
  buttons: "Buttons",
  text: "Text",
  colors: "Colors",
  footer: "Footer",
};

function cap(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export default function DesignPage() {
  const { user, setUser, pendingAvatarUrl, setHeaderActions, links } = useAdmin();
  const previewLinks = useMemo(() => toPublicLinks(links), [links]);

  const initial: Snapshot = {
    theme: user.theme ?? {},
    profileType: user.profileType ?? "classic",
  };
  const [past, setPast] = useState<Snapshot[]>([]);
  const [present, setPresent] = useState<Snapshot>(initial);
  const [future, setFuture] = useState<Snapshot[]>([]);
  const [savedSnap, setSavedSnap] = useState<Snapshot>(initial);

  const [view, setView] = useState<View>("menu");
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
    (next: Partial<ThemeConfig>) => commit({ ...present, theme: { ...present.theme, ...next } }),
    [commit, present],
  );
  const selectPreset = useCallback(
    (id: string) => {
      // Switching presets resets style overrides, but a user-uploaded wallpaper
      // is a deliberate choice — keep it (and its settings) until removed explicitly.
      const { backgroundImageUrl, backgroundType, backgroundEffect, backgroundTint, backgroundTintStrength, backgroundGrain } =
        present.theme;
      commit({
        ...present,
        theme: {
          preset: id,
          ...(backgroundImageUrl
            ? { backgroundImageUrl, backgroundType, backgroundEffect, backgroundTint, backgroundTintStrength, backgroundGrain }
            : {}),
        },
      });
    },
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

  const detail = useMemo(() => {
    switch (view) {
      case "template":
        return (
          <TemplatePanel profileType={profileType} onSelect={selectTemplate} />
        );
      case "theme":
        return <ThemePanel theme={theme} onSelect={selectPreset} />;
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
      default:
        return null;
    }
  }, [view, theme, profileType, patch, selectPreset, selectTemplate]);

  return (
    <div className="flex h-full flex-col lg:flex-row lg:overflow-hidden">
      {/* Left: drill-down menu / detail (scrolls) */}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-[640px] px-6 py-8 lg:px-10">
          {error && <p role="alert" className="mb-4 text-xs font-semibold text-coral">{error}</p>}

          {view === "menu" ? (
            <div className="flex flex-col gap-8">
              <div>
                <h1 className="font-display text-2xl font-bold text-ink">Customize your page</h1>
                <p className="mt-1 text-sm text-ink-soft">
                  Pick a category to fine-tune how your page looks.
                </p>
              </div>
              {GROUPS.map((group) => (
                <div key={group.heading}>
                  <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-ink-soft/60">
                    {group.heading}
                  </p>
                  <div className="flex flex-col gap-2.5">
                    {group.items.map((item) => (
                      <MenuRow
                        key={item.id}
                        icon={item.icon}
                        label={item.label}
                        subtitle={item.subtitle(present)}
                        onClick={() => setView(item.id)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div>
              <button
                type="button"
                onClick={() => setView("menu")}
                className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft transition-colors hover:text-ink"
              >
                <IconBack />
                All categories
              </button>
              <h1 className="sr-only">{TITLES[view]}</h1>
              {detail}
            </div>
          )}
        </div>
      </div>

      {/* Right: live preview — stays pinned while the left scrolls */}
      <div className="hidden shrink-0 border-l border-ink/10 bg-cream-2/40 lg:flex lg:w-[460px]">
        <div className="flex h-full w-full items-center justify-center px-6 py-8">
          <PhonePreview
            user={pendingAvatarUrl ? { ...user, avatarUrl: pendingAvatarUrl } : user}
            theme={theme}
            profileType={profileType}
            links={previewLinks}
          />
        </div>
      </div>
    </div>
  );
}

// -------- drill-down menu row --------

function MenuRow({
  icon,
  label,
  subtitle,
  onClick,
}: {
  icon: ReactNode;
  label: string;
  subtitle: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex w-full items-center gap-4 rounded-2xl border border-ink/10 bg-white px-4 py-3.5 text-left transition-all hover:border-ink/25 hover:shadow-sm"
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ink/[0.06] text-ink [&>svg]:size-5">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-bold text-ink">{label}</span>
        <span className="block truncate text-xs text-ink-soft">{subtitle}</span>
      </span>
      <span className="shrink-0 text-ink-soft/50 transition-transform group-hover:translate-x-0.5 [&>svg]:size-5">
        <IconChevron />
      </span>
    </button>
  );
}

// -------- template picker (drill-down detail) --------

function TemplatePanel({
  profileType,
  onSelect,
}: {
  profileType: ProfileType;
  onSelect: (id: ProfileType) => void;
}) {
  return (
    <div>
      <div className="mb-4">
        <h2 className="font-display text-xl font-bold text-ink">Page template</h2>
        <p className="mt-1 text-sm text-ink-soft">Choose the layout for your public page.</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {TEMPLATES.map((tpl) => {
          const selected = profileType === tpl.id;
          return (
            <button
              key={tpl.id}
              type="button"
              onClick={() => onSelect(tpl.id)}
              aria-pressed={selected}
              className={`overflow-hidden rounded-2xl border-2 text-left transition-all ${
                selected ? "border-ink shadow-card" : "border-ink/10 hover:border-ink/25"
              }`}
            >
              <div
                className="grid h-16 w-full place-items-center text-xl text-white/90"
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
        <p className="mt-4 rounded-xl bg-sun/20 px-4 py-2.5 text-xs font-medium leading-relaxed text-ink">
          Theme colors &amp; fonts style the Classic layout. The{" "}
          {getTemplate(profileType).label} template uses its own curated look — add its content from
          the{" "}
          <Link
            href="/admin/links"
            className="font-bold underline decoration-coral decoration-2 underline-offset-2"
          >
            Links
          </Link>{" "}
          tab.
        </p>
      )}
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
function IconBack() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}
function IconChevron() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

// -------- category icons --------

function IconLayout() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M9 21V9" />
    </svg>
  );
}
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
