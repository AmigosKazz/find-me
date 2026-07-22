export type BackgroundType = "color" | "gradient" | "image";
export type ButtonShape = "rounded" | "pill" | "square";
export type ButtonFill = "solid" | "outline" | "soft";
export type FontFamily = "sans" | "serif" | "rounded" | "mono";

/** Per-user overrides. Any null/undefined field inherits the preset default. */
export type ThemeConfig = {
  preset?: string;
  backgroundType?: BackgroundType | null;
  backgroundColor?: string | null;
  backgroundImageUrl?: string | null;
  accentColor?: string | null;
  buttonShape?: ButtonShape | null;
  buttonFill?: ButtonFill | null;
  fontFamily?: FontFamily | null;
};

type Preset = {
  id: string;
  label: string;
  background: string;
  dark: boolean;
  accentColor: string;
  buttonShape: ButtonShape;
  buttonFill: ButtonFill;
  fontFamily: FontFamily;
};

export const PRESETS: Preset[] = [
  {
    id: "classic",
    label: "Classic",
    background: "#fbf7f0",
    dark: false,
    accentColor: "#23203a",
    buttonShape: "rounded",
    buttonFill: "solid",
    fontFamily: "sans",
  },
  {
    id: "noir",
    label: "Noir",
    background: "#16141f",
    dark: true,
    accentColor: "#a78bfa",
    buttonShape: "pill",
    buttonFill: "outline",
    fontFamily: "rounded",
  },
  {
    id: "sunset",
    label: "Sunset",
    background: "linear-gradient(160deg, #ffb47a 0%, #ff6957 55%, #b5179e 100%)",
    dark: true,
    accentColor: "#ffffff",
    buttonShape: "pill",
    buttonFill: "soft",
    fontFamily: "sans",
  },
  {
    id: "ocean",
    label: "Ocean",
    background: "linear-gradient(160deg, #5aa7ff 0%, #4361ee 60%, #3a0ca3 100%)",
    dark: true,
    accentColor: "#ffffff",
    buttonShape: "rounded",
    buttonFill: "soft",
    fontFamily: "sans",
  },
  {
    id: "mint",
    label: "Mint",
    background: "linear-gradient(160deg, #d7fbe8 0%, #9af0c6 100%)",
    dark: false,
    accentColor: "#0f7a52",
    buttonShape: "rounded",
    buttonFill: "solid",
    fontFamily: "rounded",
  },
];

export const DEFAULT_PRESET = PRESETS[0];

const FONT_STACKS: Record<FontFamily, string> = {
  sans: "'Inter', system-ui, -apple-system, sans-serif",
  serif: "Georgia, 'Times New Roman', serif",
  rounded: "'DM Sans', system-ui, sans-serif",
  mono: "'JetBrains Mono', ui-monospace, monospace",
};

const SHAPE_RADIUS: Record<ButtonShape, string> = {
  rounded: "16px",
  pill: "9999px",
  square: "6px",
};

export type ResolvedTheme = {
  presetId: string;
  background: string;
  dark: boolean;
  textColor: string;
  subTextColor: string;
  accentColor: string;
  fontFamily: string;
  buttonRadius: string;
  buttonFill: ButtonFill;
};

export function getPreset(id?: string): Preset {
  return PRESETS.find((p) => p.id === id) ?? DEFAULT_PRESET;
}

export function resolveTheme(theme?: ThemeConfig | null): ResolvedTheme {
  const preset = getPreset(theme?.preset);

  let background = preset.background;
  const type = theme?.backgroundType ?? undefined;
  if (type === "image" && theme?.backgroundImageUrl) {
    background = `url('${theme.backgroundImageUrl}') center / cover no-repeat`;
  } else if (type === "color" && theme?.backgroundColor) {
    background = theme.backgroundColor;
  }

  const dark = preset.dark;
  const fontFamily = FONT_STACKS[theme?.fontFamily ?? preset.fontFamily];
  const buttonRadius = SHAPE_RADIUS[theme?.buttonShape ?? preset.buttonShape];

  return {
    presetId: preset.id,
    background,
    dark,
    textColor: dark ? "#ffffff" : "#23203a",
    subTextColor: dark ? "rgba(255,255,255,0.72)" : "rgba(35,32,58,0.62)",
    accentColor: theme?.accentColor ?? preset.accentColor,
    fontFamily,
    buttonRadius,
    buttonFill: theme?.buttonFill ?? preset.buttonFill,
  };
}

/** Inline styles for a link button given the resolved theme. */
export function buttonStyle(t: ResolvedTheme): React.CSSProperties {
  const base: React.CSSProperties = { borderRadius: t.buttonRadius };
  if (t.buttonFill === "solid") {
    return {
      ...base,
      background: t.accentColor,
      color: contrastText(t.accentColor),
      border: "1px solid transparent",
    };
  }
  if (t.buttonFill === "outline") {
    return {
      ...base,
      background: "transparent",
      color: t.dark ? "#ffffff" : t.accentColor,
      border: `1.5px solid ${t.dark ? "rgba(255,255,255,0.45)" : t.accentColor}`,
    };
  }
  // soft
  return {
    ...base,
    background: t.dark ? "rgba(255,255,255,0.14)" : withAlpha(t.accentColor, 0.12),
    color: t.dark ? "#ffffff" : t.accentColor,
    border: "1px solid transparent",
  };
}

function withAlpha(hex: string, alpha: number): string {
  const c = hex.replace("#", "");
  if (c.length !== 6) return hex;
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function contrastText(hex: string): string {
  const c = hex.replace("#", "");
  if (c.length !== 6) return "#ffffff";
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.6 ? "#23203a" : "#ffffff";
}
