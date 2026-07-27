export type ProfileType =
  | "classic"
  | "developer"
  | "creator"
  | "photographer"
  | "coach"
  | "video-editor"
  | "seller"
  | "restaurant";

/**
 * Template-specific content, persisted as a single JSONB column (users.template_data).
 * Every field is optional — templates degrade gracefully when data is missing.
 */
export type TemplateData = {
  tagline?: string;

  /* developer */
  stack?: string[];
  projects?: {
    name: string;
    description?: string;
    image?: string;
    url?: string;
    tags?: string[];
  }[];

  /* creator */
  stats?: { platform: string; label?: string; count: string }[];

  /* photographer (also reused for restaurant gallery) */
  gallery?: { url: string; caption?: string; featured?: boolean }[];

  /* coach */
  bookingUrl?: string;
  offers?: {
    name: string;
    price?: string;
    description?: string;
    url?: string;
    highlight?: boolean;
  }[];
  testimonials?: { quote: string; author?: string; role?: string }[];

  /* video editor */
  showreelUrl?: string;
  videos?: { title: string; url: string }[];

  /* seller */
  products?: {
    name: string;
    price?: string;
    description?: string;
    image?: string;
    url?: string;
  }[];

  /* shop — Linktree-style collections of products to sell */
  collections?: ShopCollection[];
  /* shop — standalone linked products (not grouped into a collection) */
  shopProducts?: ShopProduct[];
  /* shop — affiliate program ids appended to matching product links */
  affiliate?: ShopAffiliate;

  /* restaurant / hospitality */
  address?: string;
  phone?: string;
  mapsUrl?: string;
  menuUrl?: string;
  hours?: { day: string; open: string }[];
};

/** A single product inside a shop collection. Sourced from a pasted link
 *  (Amazon / Shopify / a Facebook ad …) or a locally uploaded photo. */
export type ShopProduct = {
  id: string;
  name: string;
  price?: string;
  /** Original ("was") price shown struck through when a product is on sale. */
  compareAtPrice?: string;
  description?: string;
  image?: string;
  url?: string;
  /** Where the product came from — "amazon", "shopify", a hostname, or "local". */
  source?: string;
  /** Visible on the public shop. Defaults to true when omitted. */
  active?: boolean;
  /** Marked sold out — shown but not purchasable. */
  soldOut?: boolean;
};

/** Per-user affiliate program identifiers, appended to matching product links. */
export type ShopAffiliate = {
  /** Amazon Associates tracking id, appended as ?tag= on amazon.* links. */
  amazonTag?: string;
};

export type ShopCollection = {
  id: string;
  name: string;
  products: ShopProduct[];
  /** Visible on the public shop. Defaults to true when omitted. */
  active?: boolean;
};

export type TemplateMeta = {
  id: ProfileType;
  label: string;
  audience: string;
  description: string;
  /** swatch used in pickers (register wizard, admin design tab) */
  swatch: string;
  icon: string;
};

export const TEMPLATES: TemplateMeta[] = [
  {
    id: "classic",
    label: "Classic",
    audience: "Everyone",
    description: "The timeless link list — fully themeable.",
    swatch: "linear-gradient(135deg, #fbf7f0, #f4ecdf)",
    icon: "✦",
  },
  {
    id: "developer",
    label: "Dev & Designer",
    audience: "Developers & designers",
    description: "Project showcase, tech stack, GitHub front and center.",
    swatch: "linear-gradient(135deg, #16141f, #23203a)",
    icon: "</>",
  },
  {
    id: "creator",
    label: "Creator",
    audience: "Content creators",
    description: "Bold social tiles, follower counts, latest drops.",
    swatch: "linear-gradient(135deg, #ff6957, #ff8ed2)",
    icon: "★",
  },
  {
    id: "photographer",
    label: "Photographer",
    audience: "Photographers",
    description: "Full-bleed masonry gallery with featured shots.",
    swatch: "linear-gradient(135deg, #23203a, #5f5b78)",
    icon: "◉",
  },
  {
    id: "coach",
    label: "Coach",
    audience: "Coaches & consultants",
    description: "Booking CTA, offers with pricing, testimonials.",
    swatch: "linear-gradient(135deg, #2fd18c, #0e7a4f)",
    icon: "◍",
  },
  {
    id: "video-editor",
    label: "Video Editor",
    audience: "Video editors & filmmakers",
    description: "Cinematic showreel, video portfolio, platform links.",
    swatch: "linear-gradient(135deg, #0f0d16, #2665d6)",
    icon: "▶",
  },
  {
    id: "seller",
    label: "Seller",
    audience: "Product sellers",
    description: "A shopfront: product cards, prices, buy links.",
    swatch: "linear-gradient(135deg, #ffc53d, #ff6957)",
    icon: "◆",
  },
  {
    id: "restaurant",
    label: "Restaurant & Stay",
    audience: "Restaurants & hospitality",
    description: "Menu, opening hours, photos and directions.",
    swatch: "linear-gradient(135deg, #7a2540, #ff6957)",
    icon: "❖",
  },
];

export function getTemplate(id?: string | null): TemplateMeta {
  return TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0];
}

/** A short, human label for where a product link points (shown on product cards). */
export function sourceFromUrl(raw?: string): string | null {
  if (!raw) return null;
  try {
    const host = new URL(raw.startsWith("http") ? raw : `https://${raw}`).hostname.replace(/^www\./, "");
    if (host.includes("amazon.")) return "amazon";
    if (host.includes("shopify.") || host.endsWith("myshopify.com")) return "shopify";
    if (host.includes("facebook.") || host === "fb.me") return "facebook";
    if (host.includes("etsy.")) return "etsy";
    if (host.includes("aliexpress.")) return "aliexpress";
    return host.split(".")[0];
  } catch {
    return null;
  }
}

/** Appends the user's affiliate id to a product link when the host supports it
 *  (currently Amazon Associates via ?tag=). Returns the URL untouched otherwise. */
export function applyAffiliate(url: string | undefined, affiliate?: ShopAffiliate): string | undefined {
  const tag = affiliate?.amazonTag?.trim();
  if (!url || !tag) return url;
  try {
    const u = new URL(url.startsWith("http") ? url : `https://${url}`);
    if (u.hostname.replace(/^www\./, "").includes("amazon.")) {
      u.searchParams.set("tag", tag);
      return u.toString();
    }
    return url;
  } catch {
    return url;
  }
}

/** Turns a YouTube / Vimeo watch URL into an embeddable player URL. */
export function toEmbedUrl(raw?: string): string | null {
  if (!raw) return null;
  try {
    const url = new URL(raw.startsWith("http") ? raw : `https://${raw}`);
    const host = url.hostname.replace(/^www\./, "");
    if (host === "youtu.be") {
      const id = url.pathname.slice(1).split("/")[0];
      return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }
    if (host.endsWith("youtube.com")) {
      if (url.pathname.startsWith("/embed/")) return url.toString();
      if (url.pathname.startsWith("/shorts/")) {
        const id = url.pathname.split("/")[2];
        return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
      }
      const id = url.searchParams.get("v");
      return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }
    if (host.endsWith("vimeo.com")) {
      const id = url.pathname.split("/").filter(Boolean)[0];
      return id && /^\d+$/.test(id) ? `https://player.vimeo.com/video/${id}` : null;
    }
    return null;
  } catch {
    return null;
  }
}
