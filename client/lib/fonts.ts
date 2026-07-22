export type FontCategory = "Sans" | "Serif" | "Display" | "Handwriting" | "Mono";

export type FontDef = {
  /** Google Fonts family name, e.g. "Space Grotesk". Also the stored id. */
  id: string;
  label: string;
  category: FontCategory;
  weights: number[];
  /** CSS font-family stack. */
  stack: string;
};

const FALLBACK: Record<FontCategory, string> = {
  Sans: "system-ui, -apple-system, sans-serif",
  Serif: "Georgia, 'Times New Roman', serif",
  Display: "system-ui, sans-serif",
  Handwriting: "cursive",
  Mono: "ui-monospace, SFMono-Regular, monospace",
};

function def(id: string, category: FontCategory, weights: number[], label?: string): FontDef {
  return {
    id,
    label: label ?? id,
    category,
    weights,
    stack: `'${id}', ${FALLBACK[category]}`,
  };
}

export const FONTS: FontDef[] = [
  // Sans
  def("Inter", "Sans", [400, 500, 600, 700]),
  def("DM Sans", "Sans", [400, 500, 600, 700]),
  def("Poppins", "Sans", [400, 500, 600, 700]),
  def("Montserrat", "Sans", [400, 500, 600, 700]),
  def("Work Sans", "Sans", [400, 500, 600, 700]),
  def("Sora", "Sans", [400, 500, 600, 700]),
  def("Outfit", "Sans", [400, 500, 600, 700]),
  def("Space Grotesk", "Sans", [400, 500, 600, 700]),
  def("Josefin Sans", "Sans", [400, 500, 600, 700]),
  def("Archivo", "Sans", [400, 500, 600, 700]),
  def("Plus Jakarta Sans", "Sans", [400, 500, 600, 700]),
  // Serif
  def("Playfair Display", "Serif", [400, 500, 600, 700]),
  def("Lora", "Serif", [400, 500, 600, 700]),
  def("Fraunces", "Serif", [400, 500, 600, 700]),
  def("Libre Baskerville", "Serif", [400, 700]),
  def("Cormorant Garamond", "Serif", [400, 500, 600, 700]),
  def("DM Serif Display", "Serif", [400]),
  // Display
  def("Oxanium", "Display", [400, 600, 700]),
  def("Bebas Neue", "Display", [400]),
  def("Righteous", "Display", [400]),
  def("Abril Fatface", "Display", [400]),
  def("Anton", "Display", [400]),
  def("Unbounded", "Display", [400, 600, 700]),
  def("Syne", "Display", [400, 600, 700, 800]),
  // Handwriting
  def("Caveat", "Handwriting", [400, 600, 700]),
  def("Pacifico", "Handwriting", [400]),
  def("Dancing Script", "Handwriting", [400, 600, 700]),
  // Mono
  def("JetBrains Mono", "Mono", [400, 500, 700]),
  def("Space Mono", "Mono", [400, 700]),
  def("IBM Plex Mono", "Mono", [400, 500, 600]),
];

export const DEFAULT_FONT_ID = "DM Sans";

const BY_ID = new Map(FONTS.map((f) => [f.id, f]));

export function getFont(id?: string | null): FontDef {
  return (id && BY_ID.get(id)) || BY_ID.get(DEFAULT_FONT_ID)!;
}

export function fontStack(id?: string | null): string {
  return getFont(id).stack;
}

export const FONT_CATEGORIES: FontCategory[] = ["Sans", "Serif", "Display", "Handwriting", "Mono"];

/** Builds a single Google Fonts CSS2 stylesheet URL for the given font ids. */
export function googleFontsHref(ids: (string | null | undefined)[]): string | null {
  const seen = new Set<string>();
  const families: string[] = [];
  for (const id of ids) {
    if (!id) continue;
    const f = BY_ID.get(id);
    if (!f || seen.has(f.id)) continue;
    seen.add(f.id);
    const name = f.id.replace(/ /g, "+");
    families.push(`family=${name}:wght@${f.weights.join(";")}`);
  }
  if (families.length === 0) return null;
  return `https://fonts.googleapis.com/css2?${families.join("&")}&display=swap`;
}
