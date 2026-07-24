"use client";

import { useMemo, useRef, useState } from "react";
import { FONTS, FONT_CATEGORIES, fontStack, getFont, type FontCategory } from "@/lib/fonts";
import FontLoader from "@/components/profile/FontLoader";
import { api, ApiError } from "@/lib/api";
import {
  PRESETS,
  getPreset,
  presetSwatch,
  type BackgroundEffect,
  type BackgroundType,
  type ButtonCorner,
  type ButtonShadow,
  type ButtonStyle,
  type PatternId,
  type ThemeConfig,
} from "@/lib/theme";
import {
  ColorField,
  Dropdown,
  Field,
  FieldBlock,
  OptionCards,
  Segmented,
  Slider,
  Toggle,
  type Option,
} from "./controls";

type PanelProps = {
  theme: ThemeConfig;
  patch: (next: Partial<ThemeConfig>) => void;
};

/** Resolve an override falling back to the active preset's value. */
function useResolved(theme: ThemeConfig) {
  return getPreset(theme.preset);
}

// ---------------- Theme (preset grid) ----------------

export function ThemePanel({
  theme,
  onSelect,
}: {
  theme: ThemeConfig;
  onSelect: (id: string) => void;
}) {
  const active = getPreset(theme.preset).id;
  return (
    <PanelShell title="Themes" hint="Start from a curated look, then fine-tune every detail.">
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {PRESETS.map((p) => {
          const selected = active === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelect(p.id)}
              aria-pressed={selected}
              className={`group overflow-hidden rounded-2xl border-2 text-left transition-all ${
                selected ? "border-ink shadow-card" : "border-ink/10 hover:border-ink/30"
              }`}
            >
              <div className="relative grid h-24 place-items-center" style={presetSwatch(p)}>
                {!p.curated && (
                  <span className="text-[11px] font-bold uppercase tracking-wide text-ink-soft">
                    Custom
                  </span>
                )}
                {p.curated && (
                  <span
                    className="rounded-full px-3 py-1 text-[10px] font-bold"
                    style={{ background: p.buttonColor, color: p.buttonTextColor }}
                  >
                    Aa
                  </span>
                )}
              </div>
              <div className="px-2.5 py-1.5 text-[11px] font-bold text-ink">{p.label}</div>
            </button>
          );
        })}
      </div>
    </PanelShell>
  );
}

// ---------------- Wallpaper ----------------

const BG_TYPES: Option<BackgroundType>[] = [
  { id: "fill", label: "Fill" },
  { id: "gradient", label: "Gradient" },
  { id: "blur", label: "Blur" },
  { id: "pattern", label: "Pattern" },
  { id: "image", label: "Image" },
];

const PATTERNS: Option<PatternId>[] = [
  { id: "dots", label: "Dots" },
  { id: "grid", label: "Grid" },
  { id: "graph", label: "Graph" },
  { id: "stripes", label: "Stripes" },
  { id: "waves", label: "Waves" },
];

const EFFECTS: Option<BackgroundEffect>[] = [
  { id: "none", label: "None" },
  { id: "mono", label: "Mono" },
  { id: "blur", label: "Blur" },
  { id: "halftone", label: "Halftone" },
];

export function WallpaperPanel({ theme, patch }: PanelProps) {
  const p = useResolved(theme);
  const type = theme.backgroundType ?? p.backgroundType;
  const needsSecondColor = type === "gradient" || type === "blur";

  return (
    <PanelShell title="Wallpaper" hint="Choose how the page background is painted.">
      <FieldBlock label="Style">
        <OptionCards
          columns={5}
          options={BG_TYPES}
          value={type}
          onChange={(v) => patch({ backgroundType: v })}
        />
      </FieldBlock>

      {type !== "image" && (
        <ColorField
          label={needsSecondColor ? "Color one" : "Background color"}
          value={theme.backgroundColor ?? p.backgroundColor}
          onChange={(v) => patch({ backgroundColor: v })}
        />
      )}
      {needsSecondColor && (
        <ColorField
          label="Color two"
          value={theme.backgroundColor2 ?? p.backgroundColor2}
          onChange={(v) => patch({ backgroundColor2: v })}
        />
      )}

      {type === "pattern" && (
        <FieldBlock label="Pattern">
          <Segmented
            options={PATTERNS}
            value={theme.pattern ?? p.pattern}
            onChange={(v) => patch({ pattern: v })}
          />
        </FieldBlock>
      )}

      {type === "image" && (
        <>
          <Field
            label="Background image"
            hint="Upload an image from your device — no link needed."
          >
            <ImageUpload
              imageUrl={theme.backgroundImageUrl ?? null}
              onUploaded={(url) => patch({ backgroundImageUrl: url })}
              onClear={() => patch({ backgroundImageUrl: null })}
            />
          </Field>
          <p className="-mt-2 text-[11px] text-ink-soft">
            JPEG, PNG or WebP · up to 5 MB. Stored on Cloudflare R2.
          </p>

          {theme.backgroundImageUrl && (
            <>
              <FieldBlock label="Effect" hint="A visual filter applied to your image.">
                <OptionCards
                  columns={4}
                  options={EFFECTS}
                  value={theme.backgroundEffect ?? "none"}
                  onChange={(v) => patch({ backgroundEffect: v })}
                />
              </FieldBlock>

              <ColorField
                label="Tint"
                hint="Improves text visibility and helps make your content more accessible."
                value={theme.backgroundTint ?? (p.dark ? "#000000" : "#ffffff")}
                onChange={(v) => patch({ backgroundTint: v })}
              />
              <Slider
                label="Tint strength"
                value={theme.backgroundTintStrength ?? 0}
                onChange={(v) => patch({ backgroundTintStrength: v })}
              />

              <Field label="Noise" hint="Add a subtle grain texture over the background.">
                <Toggle
                  checked={Boolean(theme.backgroundGrain)}
                  onChange={(on) => patch({ backgroundGrain: on })}
                  label="Noise texture"
                />
              </Field>
            </>
          )}
        </>
      )}
    </PanelShell>
  );
}

// ---------------- Image upload ----------------

const IMAGE_MAX_BYTES = 5 * 1024 * 1024; // 5 MB (matches backend)

function ImageUpload({
  imageUrl,
  onUploaded,
  onClear,
}: {
  imageUrl: string | null;
  onUploaded: (url: string) => void;
  onClear: () => void;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onPick(file: File | undefined) {
    if (!file) return;
    setError(null);
    if (!file.type.startsWith("image/")) {
      setError("Choose an image file.");
      return;
    }
    if (file.size > IMAGE_MAX_BYTES) {
      setError("Image too large — keep it under 5 MB.");
      return;
    }
    setBusy(true);
    try {
      const { url } = await api.links.uploadImage(file);
      onUploaded(url);
    } catch (err) {
      setError(err instanceof ApiError ? err.body.message || "Upload failed" : "Network error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col items-end gap-2">
      <div className="relative">
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => onPick(e.target.files?.[0])}
        />

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={busy}
          aria-label={imageUrl ? "Replace background image" : "Upload background image"}
          className="block size-20 overflow-hidden rounded-2xl border border-ink/10 bg-cream-2/60 shadow-card transition-opacity disabled:opacity-50"
        >
          {imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={imageUrl} alt="Wallpaper" className="size-full object-cover object-center" />
          ) : (
            <span className="grid size-full place-items-center text-ink-soft">
              <UploadIcon />
            </span>
          )}
        </button>

        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-1.5 -right-1.5 grid size-7 place-items-center rounded-full bg-white shadow-card ring-1 ring-ink/10"
        >
          <PencilIcon />
        </span>

        {imageUrl && (
          <button
            type="button"
            onClick={onClear}
            aria-label="Remove background image"
            className="absolute -top-1.5 -right-1.5 grid size-5 place-items-center rounded-full bg-ink text-white shadow-card transition-transform hover:scale-110"
          >
            <CloseIcon />
          </button>
        )}
      </div>

      {error && <p role="alert" className="text-xs font-semibold text-coral">{error}</p>}
    </div>
  );
}

function UploadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 16V4M12 4l-4 4M12 4l4 4" />
      <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    </svg>
  );
}

function PencilIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

// ---------------- Buttons ----------------

const BTN_STYLES: Option<ButtonStyle>[] = [
  { id: "solid", label: "Solid", preview: <span className="h-5 w-10 rounded-md bg-ink" /> },
  {
    id: "glass",
    label: "Glass",
    preview: <span className="h-5 w-10 rounded-md border border-ink/25 bg-ink/10 backdrop-blur" />,
  },
  {
    id: "outline",
    label: "Outline",
    preview: <span className="h-5 w-10 rounded-md border-2 border-ink" />,
  },
];

const CORNERS: Option<ButtonCorner>[] = [
  { id: "sharp", label: "Sharp", preview: <Corner radius="2px" /> },
  { id: "rounded", label: "Rounded", preview: <Corner radius="7px" /> },
  { id: "curved", label: "Curved", preview: <Corner radius="12px" /> },
  { id: "pill", label: "Pill", preview: <Corner radius="9999px" /> },
];

const SHADOWS: Option<ButtonShadow>[] = [
  { id: "none", label: "None" },
  { id: "soft", label: "Soft" },
  { id: "strong", label: "Strong" },
  { id: "hard", label: "Hard" },
];

function Corner({ radius }: { radius: string }) {
  return (
    <span
      className="size-6 border-2 border-ink"
      style={{ borderRadius: radius, borderRight: "none", borderBottom: "none" }}
    />
  );
}

export function ButtonsPanel({ theme, patch }: PanelProps) {
  const p = useResolved(theme);
  return (
    <PanelShell title="Buttons" hint="Shape and color your link buttons.">
      <FieldBlock label="Style">
        <OptionCards
          options={BTN_STYLES}
          value={theme.buttonStyle ?? p.buttonStyle}
          onChange={(v) => patch({ buttonStyle: v })}
        />
      </FieldBlock>
      <FieldBlock label="Corners">
        <OptionCards
          columns={4}
          options={CORNERS}
          value={theme.buttonCorner ?? p.buttonCorner}
          onChange={(v) => patch({ buttonCorner: v })}
        />
      </FieldBlock>
      <FieldBlock label="Shadow">
        <Segmented
          options={SHADOWS}
          value={theme.buttonShadow ?? p.buttonShadow}
          onChange={(v) => patch({ buttonShadow: v })}
        />
      </FieldBlock>
      <div className="border-t border-ink/5">
        <ColorField
          label="Button color"
          value={theme.buttonColor ?? p.buttonColor}
          onChange={(v) => patch({ buttonColor: v })}
        />
        <ColorField
          label="Button text color"
          value={theme.buttonTextColor ?? p.buttonTextColor}
          onChange={(v) => patch({ buttonTextColor: v })}
        />
      </div>
    </PanelShell>
  );
}

// ---------------- Text (with free Google fonts) ----------------

export function TextPanel({ theme, patch }: PanelProps) {
  const p = useResolved(theme);
  const pageFont = theme.pageFont ?? p.pageFont;
  const useTitleFont = theme.titleFont != null;

  return (
    <PanelShell title="Text" hint="Free Google Fonts — only the ones you pick get loaded.">
      <FieldBlock label="Page font">
        <FontPicker value={pageFont} onChange={(v) => patch({ pageFont: v })} />
      </FieldBlock>

      <ColorField
        label="Page text color"
        value={theme.pageTextColor ?? p.pageTextColor}
        onChange={(v) => patch({ pageTextColor: v })}
      />

      <Field
        label="Different title font"
        hint="Give your name a distinct display font."
      >
        <Toggle
          checked={useTitleFont}
          onChange={(on) => patch({ titleFont: on ? pageFont : null })}
          label="Different title font"
        />
      </Field>

      {useTitleFont && (
        <FieldBlock label="Title font">
          <FontPicker
            value={theme.titleFont ?? pageFont}
            onChange={(v) => patch({ titleFont: v })}
          />
        </FieldBlock>
      )}

      <ColorField
        label="Title color"
        value={theme.titleColor ?? p.titleColor}
        onChange={(v) => patch({ titleColor: v })}
      />
    </PanelShell>
  );
}

/** Searchable Google-font dropdown with live previews. */
function FontPicker({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<FontCategory | "All">("All");
  const selected = getFont(value);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FONTS.filter(
      (f) =>
        (cat === "All" || f.category === cat) &&
        (q === "" || f.label.toLowerCase().includes(q)),
    );
  }, [query, cat]);

  // Preload every visible option so previews render in their real face.
  const previewIds = useMemo(() => results.map((f) => f.id), [results]);

  return (
    <>
      <FontLoader ids={[value, ...previewIds]} />
      <Dropdown
        width="min(360px, 92vw)"
        trigger={(open) => (
          <span
            className={`flex w-full items-center justify-between rounded-xl border bg-white px-3.5 py-2.5 text-sm transition-colors ${
              open ? "border-ink" : "border-ink/10 hover:border-ink/25"
            }`}
          >
            <span style={{ fontFamily: fontStack(value) }} className="truncate text-ink">
              {selected.label}
            </span>
            <span className="ml-2 shrink-0 text-[10px] font-semibold uppercase tracking-wide text-ink-soft">
              {selected.category}
            </span>
          </span>
        )}
      >
        {(close) => (
          <div className="flex flex-col gap-2">
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search fonts…"
              className="w-full rounded-lg border border-ink/10 bg-cream-2/50 px-3 py-2 text-sm text-ink outline-none focus:border-ink"
            />
            <div className="flex flex-wrap gap-1.5">
              {(["All", ...FONT_CATEGORIES] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    cat === c ? "bg-ink text-cream" : "bg-ink/[0.06] text-ink-soft hover:bg-ink/10"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="max-h-[220px] overflow-y-auto">
              {results.map((f) => {
                const active = f.id === value;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      onChange(f.id);
                      close();
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left transition-colors ${
                      active ? "bg-ink/[0.06]" : "hover:bg-ink/[0.04]"
                    }`}
                  >
                    <span className="text-[15px] text-ink" style={{ fontFamily: fontStack(f.id) }}>
                      {f.label}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-wide text-ink-soft/70">
                      {f.category}
                    </span>
                  </button>
                );
              })}
              {results.length === 0 && (
                <p className="px-3 py-6 text-center text-xs text-ink-soft">No fonts match.</p>
              )}
            </div>
          </div>
        )}
      </Dropdown>
    </>
  );
}

// ---------------- Colors ----------------

export function ColorsPanel({ theme, patch }: PanelProps) {
  const p = useResolved(theme);
  const type = theme.backgroundType ?? p.backgroundType;
  return (
    <PanelShell title="Colors" hint="Every color in one place.">
      {type !== "image" && (
        <ColorField
          label="Background"
          value={theme.backgroundColor ?? p.backgroundColor}
          onChange={(v) => patch({ backgroundColor: v })}
        />
      )}
      <ColorField
        label="Buttons"
        value={theme.buttonColor ?? p.buttonColor}
        onChange={(v) => patch({ buttonColor: v })}
      />
      <ColorField
        label="Button text"
        value={theme.buttonTextColor ?? p.buttonTextColor}
        onChange={(v) => patch({ buttonTextColor: v })}
      />
      <ColorField
        label="Page text"
        value={theme.pageTextColor ?? p.pageTextColor}
        onChange={(v) => patch({ pageTextColor: v })}
      />
      <ColorField
        label="Title"
        value={theme.titleColor ?? p.titleColor}
        onChange={(v) => patch({ titleColor: v })}
      />
    </PanelShell>
  );
}

// ---------------- Footer ----------------

export function FooterPanel({ theme, patch }: PanelProps) {
  const p = useResolved(theme);
  return (
    <PanelShell title="Footer" hint="Control the “Powered by Find-me” credit on your page.">
      <Field label="Hide footer credit" hint="Remove the small “Powered by Find-me” line at the bottom.">
        <Toggle
          checked={Boolean(theme.hideBadge)}
          onChange={(on) => patch({ hideBadge: on })}
          label="Hide footer credit"
        />
      </Field>
      {!theme.hideBadge && (
        <ColorField
          label="Footer color"
          hint="Pick the color of the “Powered by Find-me” text."
          value={theme.footerColor ?? (p.dark ? "#ffffff" : "#23203a")}
          onChange={(v) => patch({ footerColor: v })}
        />
      )}
    </PanelShell>
  );
}

// ---------------- shell ----------------

function PanelShell({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-4">
        <h2 className="font-display text-xl font-bold text-ink">{title}</h2>
        {hint && <p className="mt-1 text-sm text-ink-soft">{hint}</p>}
      </div>
      <div className="divide-y divide-ink/5">{children}</div>
    </div>
  );
}
