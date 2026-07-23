import type { CSSProperties } from "react";
import { DEFAULT_FONT_ID, fontStack } from "./fonts";

export type BackgroundType = "fill" | "gradient" | "blur" | "pattern" | "image";
export type BackgroundEffect = "none" | "mono" | "blur" | "halftone";
export type ButtonStyle = "solid" | "glass" | "outline";
export type ButtonCorner = "sharp" | "rounded" | "curved" | "pill";
export type ButtonShadow = "none" | "soft" | "strong" | "hard";
export type PatternId = "dots" | "grid" | "graph" | "stripes" | "waves";

/** Per-user overrides. Any null/undefined field inherits the preset default. */
export type ThemeConfig = {
  preset?: string | null;

  // wallpaper
  backgroundType?: BackgroundType | null;
  backgroundColor?: string | null;
  backgroundColor2?: string | null;
  backgroundImageUrl?: string | null;
  backgroundEffect?: BackgroundEffect | null;
  backgroundTint?: string | null;
  backgroundTintStrength?: number | null;
  backgroundGrain?: boolean | null;
  pattern?: PatternId | null;

  // buttons
  buttonStyle?: ButtonStyle | null;
  buttonCorner?: ButtonCorner | null;
  buttonShadow?: ButtonShadow | null;
  buttonColor?: string | null;
  buttonTextColor?: string | null;

  // text
  pageFont?: string | null;
  titleFont?: string | null;
  pageTextColor?: string | null;
  titleColor?: string | null;

  // footer
  hideBadge?: boolean | null;
  footerColor?: string | null;
};

export type Preset = {
  id: string;
  label: string;
  curated: boolean;
  dark: boolean;
  backgroundType: BackgroundType;
  backgroundColor: string;
  backgroundColor2: string;
  pattern: PatternId;
  pageTextColor: string;
  titleColor: string;
  buttonStyle: ButtonStyle;
  buttonCorner: ButtonCorner;
  buttonShadow: ButtonShadow;
  buttonColor: string;
  buttonTextColor: string;
  pageFont: string;
};

// Base defaults shared by presets to keep declarations terse.
const base = {
  curated: true,
  backgroundType: "fill" as BackgroundType,
  backgroundColor2: "#ffffff",
  pattern: "dots" as PatternId,
  buttonCorner: "rounded" as ButtonCorner,
  buttonShadow: "soft" as ButtonShadow,
  pageFont: DEFAULT_FONT_ID,
};

export const PRESETS: Preset[] = [
  {
    ...base,
    id: "custom",
    label: "Custom",
    curated: false,
    dark: false,
    backgroundColor: "#fbf7f0",
    backgroundColor2: "#f4ecdf",
    pageTextColor: "#23203a",
    titleColor: "#23203a",
    buttonStyle: "solid",
    buttonColor: "#23203a",
    buttonTextColor: "#fbf7f0",
  },
  {
    ...base,
    id: "air",
    label: "Air",
    dark: false,
    backgroundColor: "#ffffff",
    pageTextColor: "#111111",
    titleColor: "#111111",
    buttonStyle: "outline",
    buttonCorner: "curved",
    buttonShadow: "none",
    buttonColor: "#111111",
    buttonTextColor: "#111111",
    pageFont: "Inter",
  },
  {
    ...base,
    id: "noir",
    label: "Noir",
    dark: true,
    backgroundColor: "#16141f",
    pageTextColor: "#f4f2ff",
    titleColor: "#ffffff",
    buttonStyle: "outline",
    buttonCorner: "pill",
    buttonShadow: "none",
    buttonColor: "#a78bfa",
    buttonTextColor: "#ffffff",
    pageFont: "Space Grotesk",
  },
  {
    ...base,
    id: "agate",
    label: "Agate",
    dark: true,
    backgroundType: "gradient",
    backgroundColor: "#0f2027",
    backgroundColor2: "#2c5364",
    pageTextColor: "#eafcff",
    titleColor: "#ffffff",
    buttonStyle: "glass",
    buttonCorner: "curved",
    buttonShadow: "soft",
    buttonColor: "#eafcff",
    buttonTextColor: "#ffffff",
    pageFont: "Outfit",
  },
  {
    ...base,
    id: "sunset",
    label: "Sunset",
    dark: true,
    backgroundType: "gradient",
    backgroundColor: "#ff8a5c",
    backgroundColor2: "#b5179e",
    pageTextColor: "#fff5fb",
    titleColor: "#ffffff",
    buttonStyle: "glass",
    buttonCorner: "pill",
    buttonShadow: "soft",
    buttonColor: "#ffffff",
    buttonTextColor: "#ffffff",
    pageFont: "Poppins",
  },
  {
    ...base,
    id: "ocean",
    label: "Ocean",
    dark: true,
    backgroundType: "gradient",
    backgroundColor: "#5aa7ff",
    backgroundColor2: "#3a0ca3",
    pageTextColor: "#eef4ff",
    titleColor: "#ffffff",
    buttonStyle: "solid",
    buttonColor: "#ffffff",
    buttonTextColor: "#3a0ca3",
    pageFont: "Sora",
  },
  {
    ...base,
    id: "mint",
    label: "Mint",
    dark: false,
    backgroundType: "gradient",
    backgroundColor: "#d7fbe8",
    backgroundColor2: "#9af0c6",
    pageTextColor: "#0f5137",
    titleColor: "#0e7a4f",
    buttonStyle: "solid",
    buttonColor: "#0e7a4f",
    buttonTextColor: "#ffffff",
    pageFont: "Work Sans",
  },
  {
    ...base,
    id: "bloom",
    label: "Bloom",
    dark: false,
    backgroundType: "blur",
    backgroundColor: "#ffd7ec",
    backgroundColor2: "#c8b6ff",
    pageTextColor: "#4a1d54",
    titleColor: "#7a2f86",
    buttonStyle: "solid",
    buttonCorner: "pill",
    buttonColor: "#ffffff",
    buttonTextColor: "#7a2f86",
    pageFont: "Fraunces",
  },
  {
    ...base,
    id: "grid",
    label: "Grid",
    dark: false,
    backgroundType: "pattern",
    pattern: "graph",
    backgroundColor: "#f4ecdf",
    backgroundColor2: "#d8c7a8",
    pageTextColor: "#2a2417",
    titleColor: "#2a2417",
    buttonStyle: "solid",
    buttonCorner: "sharp",
    buttonShadow: "hard",
    buttonColor: "#ffc53d",
    buttonTextColor: "#2a2417",
    pageFont: "Space Mono",
  },
  {
    ...base,
    id: "encore",
    label: "Encore",
    dark: true,
    backgroundColor: "#101014",
    backgroundColor2: "#1c1c22",
    backgroundType: "pattern",
    pattern: "dots",
    pageTextColor: "#eaeaea",
    titleColor: "#ffffff",
    buttonStyle: "outline",
    buttonCorner: "curved",
    buttonShadow: "none",
    buttonColor: "#ff6957",
    buttonTextColor: "#ffffff",
    pageFont: "Oxanium",
  },
  {
    ...base,
    id: "sand",
    label: "Sand",
    dark: false,
    backgroundColor: "#f0e6d2",
    pageTextColor: "#4a3f2a",
    titleColor: "#3a2f1a",
    buttonStyle: "solid",
    buttonCorner: "curved",
    buttonShadow: "soft",
    buttonColor: "#4a3f2a",
    buttonTextColor: "#f0e6d2",
    pageFont: "Playfair Display",
  },
  {
    ...base,
    id: "grape",
    label: "Grape",
    dark: true,
    backgroundType: "gradient",
    backgroundColor: "#6d5df6",
    backgroundColor2: "#b5179e",
    pageTextColor: "#f6f2ff",
    titleColor: "#ffffff",
    buttonStyle: "glass",
    buttonCorner: "pill",
    buttonShadow: "soft",
    buttonColor: "#ffffff",
    buttonTextColor: "#ffffff",
    pageFont: "Syne",
  },
];

export const DEFAULT_PRESET = PRESETS[0];

export function getPreset(id?: string | null): Preset {
  return PRESETS.find((p) => p.id === id) ?? DEFAULT_PRESET;
}

export const CORNER_RADIUS: Record<ButtonCorner, string> = {
  sharp: "3px",
  rounded: "12px",
  curved: "22px",
  pill: "9999px",
};

// -------- pattern & background helpers --------

export function patternCss(pattern: PatternId, color: string, tint: string): string {
  switch (pattern) {
    case "grid":
      return `linear-gradient(${tint} 1px, transparent 1px), linear-gradient(90deg, ${tint} 1px, transparent 1px)`;
    case "graph":
      return `linear-gradient(${tint} 1px, transparent 1px), linear-gradient(90deg, ${tint} 1px, transparent 1px), linear-gradient(${tint} 1px, transparent 1px), linear-gradient(90deg, ${tint} 1px, transparent 1px)`;
    case "stripes":
      return `repeating-linear-gradient(45deg, ${tint} 0 2px, transparent 2px 14px)`;
    case "waves":
      return `radial-gradient(circle at 50% 100%, transparent 18px, ${tint} 19px, transparent 20px)`;
    case "dots":
    default:
      return `radial-gradient(${tint} 1.4px, transparent 1.6px)`;
  }
}

const PATTERN_SIZE: Record<PatternId, string> = {
  dots: "18px 18px",
  grid: "26px 26px",
  graph: "80px 80px, 80px 80px, 16px 16px, 16px 16px",
  stripes: "20px 20px",
  waves: "40px 20px",
};

export type ResolvedBackground = {
  /** value for `background` shorthand (color/gradient) */
  color: string;
  /** optional overlay layer painted above `color` (patterns / blur blobs) */
  overlay?: { backgroundImage: string; backgroundSize?: string };
  /** full-bleed image handled separately */
  image?: string;
  /** visual filter applied to the media layer only */
  effect: BackgroundEffect;
  /** color scrim over the media for text legibility (already alpha-composited), or null */
  tint: string | null;
  /** subtle grain texture over the media */
  grain: boolean;
};

function resolveBackground(t: ResolvedFields): ResolvedBackground {
  const { backgroundType, backgroundColor, backgroundColor2, pattern, dark } = t;
  const tint = dark ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.07)";
  const media = {
    effect: t.backgroundEffect,
    tint:
      t.backgroundTintStrength > 0 ? withAlpha(t.backgroundTint, clamp01(t.backgroundTintStrength)) : null,
    grain: t.backgroundGrain,
  };

  switch (backgroundType) {
    case "gradient":
      return { ...media, color: `linear-gradient(160deg, ${backgroundColor} 0%, ${backgroundColor2} 100%)` };
    case "image":
      return {
        ...media,
        color: backgroundColor,
        image: t.backgroundImageUrl || undefined,
      };
    case "blur":
      return {
        ...media,
        color: backgroundColor,
        overlay: {
          backgroundImage: [
            `radial-gradient(60% 55% at 15% 20%, ${backgroundColor2} 0%, transparent 60%)`,
            `radial-gradient(55% 50% at 85% 30%, ${backgroundColor2} 0%, transparent 55%)`,
            `radial-gradient(70% 60% at 50% 100%, ${backgroundColor2} 0%, transparent 65%)`,
          ].join(","),
        },
      };
    case "pattern":
      return {
        ...media,
        color: backgroundColor,
        overlay: {
          backgroundImage: patternCss(pattern, backgroundColor, tint),
          backgroundSize: PATTERN_SIZE[pattern],
        },
      };
    case "fill":
    default:
      return { ...media, color: backgroundColor };
  }
}

// -------- resolution --------

type ResolvedFields = {
  backgroundType: BackgroundType;
  backgroundColor: string;
  backgroundColor2: string;
  backgroundImageUrl: string | null;
  backgroundEffect: BackgroundEffect;
  backgroundTint: string;
  backgroundTintStrength: number;
  backgroundGrain: boolean;
  pattern: PatternId;
  dark: boolean;
};

export type ResolvedTheme = {
  presetId: string;
  dark: boolean;
  background: ResolvedBackground;
  /** Adaptive color for the area *around* the framed card on the public page. */
  backdrop: string;
  pageTextColor: string;
  titleColor: string;
  subTextColor: string;
  pageFontFamily: string;
  titleFontFamily: string;
  pageFontId: string;
  titleFontId: string;
  button: {
    style: ButtonStyle;
    corner: ButtonCorner;
    shadow: ButtonShadow;
    color: string;
    textColor: string;
    radius: string;
  };
  hideBadge: boolean;
  footerColor: string | null;
};

function pick<T>(override: T | null | undefined, presetValue: T): T {
  return override === null || override === undefined ? presetValue : override;
}

export function resolveTheme(theme?: ThemeConfig | null): ResolvedTheme {
  const p = getPreset(theme?.preset);
  const t = theme ?? {};

  const backgroundType = pick(t.backgroundType, p.backgroundType);
  const backgroundColor = pick(t.backgroundColor, p.backgroundColor);
  const backgroundColor2 = pick(t.backgroundColor2, p.backgroundColor2);
  const pattern = pick(t.pattern, p.pattern);
  // Dark is derived from the primary background color so custom colors adapt.
  const dark = isDark(backgroundColor, p.dark);

  const fields: ResolvedFields = {
    backgroundType,
    backgroundColor,
    backgroundColor2,
    backgroundImageUrl: pick(t.backgroundImageUrl, null),
    backgroundEffect: pick(t.backgroundEffect, "none"),
    backgroundTint: pick(t.backgroundTint, dark ? "#000000" : "#ffffff"),
    backgroundTintStrength: pick(t.backgroundTintStrength, 0),
    backgroundGrain: Boolean(pick(t.backgroundGrain, false)),
    pattern,
    dark,
  };

  // Over an image wallpaper, muted (translucent) sub-text lets the background
  // bleed through and tint the letters. Keep it opaque there so text renders
  // exactly as chosen, independent of the image and its effect/tint.
  const hasBgImage = backgroundType === "image" && Boolean(fields.backgroundImageUrl);
  const pageTextColor = pick(t.pageTextColor, p.pageTextColor);
  const titleColor = pick(t.titleColor, p.titleColor);
  const buttonStyle = pick(t.buttonStyle, p.buttonStyle);
  const buttonCorner = pick(t.buttonCorner, p.buttonCorner);
  const buttonShadow = pick(t.buttonShadow, p.buttonShadow);
  const buttonColor = pick(t.buttonColor, p.buttonColor);
  const buttonTextColor = pick(t.buttonTextColor, p.buttonTextColor);
  const pageFontId = pick(t.pageFont, p.pageFont);
  const titleFontId = pick(t.titleFont, pageFontId);

  return {
    presetId: p.id,
    dark,
    background: resolveBackground(fields),
    backdrop: deriveBackdrop(backgroundColor, dark),
    pageTextColor,
    titleColor,
    subTextColor: withAlpha(pageTextColor, hasBgImage ? 1 : 0.66),
    pageFontFamily: fontStack(pageFontId),
    titleFontFamily: fontStack(titleFontId),
    pageFontId,
    titleFontId,
    button: {
      style: buttonStyle,
      corner: buttonCorner,
      shadow: buttonShadow,
      color: buttonColor,
      textColor: buttonTextColor,
      radius: CORNER_RADIUS[buttonCorner],
    },
    hideBadge: Boolean(pick(t.hideBadge, false)),
    footerColor: pick(t.footerColor, null),
  };
}

function clamp01(n: number): number {
  return Math.max(0, Math.min(1, n));
}

/** CSS `filter` value for the media wallpaper layer given its effect. */
export function backgroundFilter(effect: BackgroundEffect): string | undefined {
  switch (effect) {
    case "mono":
      return "grayscale(1)";
    case "blur":
      return "blur(14px)";
    case "halftone":
      return "grayscale(1) contrast(1.25) brightness(1.05)";
    case "none":
    default:
      return undefined;
  }
}

/** Overlay layer that fakes a halftone dot screen above a grayscale image. */
export const HALFTONE_OVERLAY: CSSProperties = {
  backgroundImage: "radial-gradient(currentColor 32%, transparent 34%)",
  backgroundSize: "5px 5px",
  color: "rgba(0,0,0,0.55)",
  mixBlendMode: "multiply",
};

/** Tiled SVG fractal-noise grain, applied as a faint overlay. */
export const GRAIN_OVERLAY: CSSProperties = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
  opacity: 0.14,
  mixBlendMode: "overlay",
};

const SHADOW_CSS: Record<ButtonShadow, string> = {
  none: "none",
  soft: "0 4px 14px rgba(0,0,0,0.10)",
  strong: "0 10px 26px rgba(0,0,0,0.20)",
  hard: "4px 4px 0 rgba(0,0,0,0.85)",
};

/** Inline styles for a link button given the resolved theme. */
export function buttonStyle(t: ResolvedTheme): CSSProperties {
  const b = t.button;
  const base: CSSProperties = {
    borderRadius: b.radius,
    boxShadow: SHADOW_CSS[b.shadow],
  };
  if (b.style === "outline") {
    return {
      ...base,
      background: "transparent",
      color: b.color,
      border: `1.5px solid ${b.color}`,
    };
  }
  if (b.style === "glass") {
    return {
      ...base,
      background: t.dark ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.55)",
      color: b.textColor,
      border: `1px solid ${t.dark ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.7)"}`,
      backdropFilter: "blur(10px) saturate(1.4)",
      WebkitBackdropFilter: "blur(10px) saturate(1.4)",
    };
  }
  // solid
  return {
    ...base,
    background: b.color,
    color: b.textColor,
    border: "1px solid transparent",
  };
}

/** Base fill for the framed card. Image wallpapers are painted as their own
 *  layer by the template (so effects/tint/grain apply to the image only). */
export function pageBackgroundStyle(t: ResolvedTheme): CSSProperties {
  return { background: t.background.color };
}

// -------- color utils --------

function parseHex(hex: string): [number, number, number] | null {
  const c = hex.replace("#", "");
  if (c.length === 3) {
    const r = parseInt(c[0] + c[0], 16);
    const g = parseInt(c[1] + c[1], 16);
    const b = parseInt(c[2] + c[2], 16);
    return [r, g, b];
  }
  if (c.length === 6) {
    return [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16)];
  }
  return null;
}

export function withAlpha(hex: string, alpha: number): string {
  const rgb = parseHex(hex);
  if (!rgb) return hex;
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
}

/** Lighten (ratio > 0) or darken (ratio < 0) a hex color toward white/black. */
export function shade(hex: string, ratio: number): string {
  const rgb = parseHex(hex);
  if (!rgb) return hex;
  const target = ratio < 0 ? 0 : 255;
  const r = Math.abs(ratio);
  const f = (c: number) => Math.round(c + (target - c) * r);
  return `rgb(${f(rgb[0])}, ${f(rgb[1])}, ${f(rgb[2])})`;
}

/** Backdrop around the framed card: a calmer shade of the wallpaper so the card
 *  (which carries the real wallpaper) separates and casts a visible shadow. */
function deriveBackdrop(hex: string, dark: boolean): string {
  return dark ? shade(hex, 0.14) : shade(hex, -0.12);
}

export function isDark(hex: string, fallback = false): boolean {
  const rgb = parseHex(hex);
  if (!rgb) return fallback;
  const luminance = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
  return luminance < 0.5;
}

export function contrastText(hex: string): string {
  return isDark(hex) ? "#ffffff" : "#111111";
}

/** Thumbnail background for preset/pattern swatches in the picker. */
export function presetSwatch(p: Preset): CSSProperties {
  if (p.backgroundType === "gradient" || p.backgroundType === "blur") {
    return { background: `linear-gradient(140deg, ${p.backgroundColor}, ${p.backgroundColor2})` };
  }
  return { background: p.backgroundColor };
}
