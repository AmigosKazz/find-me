"use client";

import { useEffect, useState, type ReactNode } from "react";
import { api } from "@/lib/api";
import { applyAffiliate, type ShopAffiliate, type ShopCollection, type ShopProduct } from "@/lib/templates";
import LogoMark from "@/components/ui/LogoMark";
import { useIsPreview } from "./PreviewContext";
import { Ext } from "./shared";

export type ShopTheme = {
  dark: boolean;
  textColor: string;
  subColor: string;
};

function pillColors(t: ShopTheme) {
  return {
    track: t.dark ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.06)",
    activeBg: t.dark ? "rgba(255,255,255,0.95)" : "#ffffff",
    activeText: "#1a1a1a",
  };
}

/** Wraps a template's link content in a Links / Shop toggle when the profile has
 *  any shop collections. With no collections it renders the links untouched, so
 *  non-sellers see no change. */
const HASH_PREFIX = "collection-";

export default function ProfileTabs({
  collections,
  products = [],
  username,
  avatarUrl,
  affiliate,
  linksSlot,
  theme,
}: {
  collections: ShopCollection[];
  products?: ShopProduct[];
  username: string;
  avatarUrl?: string | null;
  affiliate?: ShopAffiliate;
  linksSlot: ReactNode;
  theme: ShopTheme;
}) {
  const [tab, setTab] = useState<"links" | "shop">("links");
  const [openCollection, setOpenCollection] = useState<ShopCollection | null>(null);
  const [query, setQuery] = useState("");
  const isPreview = useIsPreview();

  // Fire-and-forget click beacon for outbound product taps. Skipped in the admin
  // preview so editing never pollutes analytics.
  function trackProductClick() {
    if (!isPreview) api.track({ username, type: "click" });
  }

  // Public view: only visible collections/products, each stripped to visible items.
  const shop = collections
    .filter((c) => c.active !== false)
    .map((c) => ({ ...c, products: c.products.filter((p) => p.active !== false) }))
    .filter((c) => c.products.length > 0);
  const standalone = products.filter((p) => p.active !== false);

  // Deep link: /{username}#collection-<id> opens straight into that collection.
  // Inert in the preview — it must not read/write the admin page's URL hash.
  useEffect(() => {
    if (isPreview || shop.length === 0) return;
    const applyHash = () => {
      const hash = decodeURIComponent(window.location.hash.replace(/^#/, ""));
      if (!hash.startsWith(HASH_PREFIX)) return;
      const id = hash.slice(HASH_PREFIX.length);
      const match = shop.find((c) => c.id === id);
      if (match) {
        setTab("shop");
        setOpenCollection(match);
      }
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
    // shop is derived each render; keying on ids keeps this stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shop.map((c) => c.id).join(",")]);

  if (shop.length === 0 && standalone.length === 0) return <>{linksSlot}</>;

  const pc = pillColors(theme);

  return (
    <div className="flex w-full flex-col">
      {/* Links / Shop toggle */}
      <div className="mb-6 flex justify-center">
        <div
          className="inline-flex items-center gap-1 rounded-full p-1"
          style={{ background: pc.track }}
          role="tablist"
          aria-label="Profile sections"
        >
          {(["links", "shop"] as const).map((key) => {
            const active = tab === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(key)}
                className="rounded-full px-6 py-2 text-sm font-bold capitalize transition-colors"
                style={
                  active
                    ? { background: pc.activeBg, color: pc.activeText }
                    : { color: theme.textColor }
                }
              >
                {key}
              </button>
            );
          })}
        </div>
      </div>

      {tab === "links" ? (
        linksSlot
      ) : (
        (() => {
          const q = query.trim().toLowerCase();
          const filteredShop = q
            ? shop.filter(
                (c) =>
                  c.name.toLowerCase().includes(q) ||
                  c.products.some((p) => p.name.toLowerCase().includes(q)),
              )
            : shop;
          const filteredStandalone = q
            ? standalone.filter((p) => p.name.toLowerCase().includes(q))
            : standalone;
          const showSearch = shop.length + standalone.length >= 3;
          const noResults = q.length > 0 && filteredShop.length === 0 && filteredStandalone.length === 0;
          return (
            <div className="flex flex-col gap-4">
              {showSearch && (
                <div
                  className="flex items-center gap-2.5 rounded-full px-4 py-3"
                  style={{ background: pc.track }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={theme.textColor} strokeWidth="2" className="shrink-0 opacity-70" aria-hidden>
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" strokeLinecap="round" />
                  </svg>
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search products"
                    aria-label="Search the shop"
                    className="min-w-0 flex-1 bg-transparent text-sm font-semibold outline-none placeholder:opacity-60"
                    style={{ color: theme.textColor }}
                  />
                </div>
              )}
              {filteredShop.map((c) => (
                <CollectionCard
                  key={c.id}
                  collection={c}
                  onOpen={isPreview ? undefined : () => setOpenCollection(c)}
                />
              ))}
              {filteredStandalone.length > 0 && (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {filteredStandalone.map((p) => (
                    <ProductCard key={p.id} product={p} affiliate={affiliate} onClick={trackProductClick} />
                  ))}
                </div>
              )}
              {noResults && (
                <p className="py-8 text-center text-sm font-semibold" style={{ color: theme.subColor }}>
                  No products match &ldquo;{query}&rdquo;.
                </p>
              )}
            </div>
          );
        })()
      )}

      {openCollection && (
        <CollectionModal
          collection={openCollection}
          username={username}
          avatarUrl={avatarUrl}
          affiliate={affiliate}
          onProductClick={trackProductClick}
          onClose={() => setOpenCollection(null)}
        />
      )}
    </div>
  );
}

/** Fills a photo tile, letterboxed on a soft backdrop so white-background product
 *  shots still read against neighbouring tiles. */
function Tile({ src, className = "" }: { src?: string; className?: string }) {
  return (
    <div className={`overflow-hidden bg-gradient-to-br from-cream-2 to-white ${className}`}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
      ) : (
        <span className="grid size-full place-items-center text-3xl text-ink/15" aria-hidden>◆</span>
      )}
    </div>
  );
}

/** A tappable collection preview: a photo collage with the name/count on a scrim. */
function CollectionCard({ collection, onOpen }: { collection: ShopCollection; onOpen?: () => void }) {
  const imgs = collection.products.filter((p) => p.image).map((p) => p.image).slice(0, 4);
  const count = collection.products.length;

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative block w-full overflow-hidden rounded-[1.6rem] shadow-card ring-1 ring-black/10 transition-transform duration-200 hover:-translate-y-1"
    >
      {/* Collage — thin dividers separate the product shots. */}
      <div className="aspect-[5/4] w-full bg-black/10">
        {imgs.length <= 1 ? (
          <Tile src={imgs[0]} className="size-full" />
        ) : imgs.length === 2 ? (
          <div className="grid size-full grid-cols-2 gap-px">
            {imgs.map((src, i) => <Tile key={i} src={src} className="h-full" />)}
          </div>
        ) : imgs.length === 3 ? (
          <div className="grid size-full grid-cols-2 grid-rows-2 gap-px">
            <Tile src={imgs[0]} className="col-span-2 h-full" />
            <Tile src={imgs[1]} className="h-full" />
            <Tile src={imgs[2]} className="h-full" />
          </div>
        ) : (
          <div className="grid size-full grid-cols-2 grid-rows-2 gap-px">
            {imgs.map((src, i) => <Tile key={i} src={src} className="h-full" />)}
          </div>
        )}
      </div>

      {/* Scrim + label */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-left">
        <div className="min-w-0">
          <p className="truncate font-title text-[17px] font-bold leading-tight text-white drop-shadow-sm">
            {collection.name}
          </p>
          <p className="mt-0.5 text-[12.5px] font-semibold text-white/85">
            {count} product{count === 1 ? "" : "s"}
          </p>
        </div>
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/25 text-white backdrop-blur-sm transition-colors group-hover:bg-white/40" aria-hidden>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </span>
      </div>
    </button>
  );
}

/** Full-screen product grid for a single collection (like tapping a Linktree shop). */
function CollectionModal({
  collection,
  username,
  avatarUrl,
  affiliate,
  onProductClick,
  onClose,
}: {
  collection: ShopCollection;
  username: string;
  avatarUrl?: string | null;
  affiliate?: ShopAffiliate;
  onProductClick?: () => void;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  // Reflect the open collection in the URL so it can be copied/shared and reopened.
  useEffect(() => {
    const target = `#${HASH_PREFIX}${collection.id}`;
    if (window.location.hash !== target) {
      history.replaceState(null, "", target);
    }
    return () => {
      if (window.location.hash === target) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    };
  }, [collection.id]);

  function shareUrl(): string {
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    // Canonical, server-rendered route → rich link previews when shared.
    return `${origin}/${username}/shop/${collection.id}`;
  }

  async function share() {
    const url = shareUrl();
    const title = `${collection.name} · @${username}`;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        /* dismissed — fall through to copy */
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  }

  const count = collection.products.length;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-white/55 backdrop-blur-2xl"
      role="dialog"
      aria-modal="true"
      aria-label={collection.name}
      onClick={onClose}
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-2 px-4 py-3" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-full bg-white/80 text-coral shadow-sm ring-1 ring-black/5">
            <LogoMark className="size-[18px]" />
          </span>
          {avatarUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={avatarUrl} alt={`@${username}`} className="size-9 rounded-full object-cover shadow-sm ring-1 ring-black/5" />
          )}
        </div>
        <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={share}
          aria-label={`Share the ${collection.name} collection`}
          className="grid size-9 place-items-center rounded-full bg-white/80 text-ink shadow-sm ring-1 ring-black/5 transition-colors hover:bg-white"
        >
          {copied ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="m5 12 4.5 4.5L19 7" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M12 15V3m0 0 4 4m-4-4L8 7" />
              <path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7" />
            </svg>
          )}
        </button>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close shop"
          className="grid size-9 place-items-center rounded-full bg-white/80 text-ink shadow-sm ring-1 ring-black/5 transition-colors hover:bg-white"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
        </div>
      </div>

      <div className="mx-auto w-full max-w-2xl px-5 pb-16" onClick={(e) => e.stopPropagation()}>
        <header className="pt-2 pb-6 text-center">
          <h2 className="font-hero text-2xl font-bold text-ink">{collection.name}</h2>
          <p className="mt-1 text-sm font-semibold text-ink-soft">
            {count} Product{count === 1 ? "" : "s"}
          </p>
        </header>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {collection.products.map((p) => (
            <ProductCard key={p.id} product={p} affiliate={affiliate} onClick={onProductClick} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProductCard({
  product: p,
  affiliate,
  onClick,
}: {
  product: ShopProduct;
  affiliate?: ShopAffiliate;
  onClick?: () => void;
}) {
  const onSale = Boolean(p.compareAtPrice && p.price && p.compareAtPrice !== p.price);
  const href = p.soldOut ? undefined : applyAffiliate(p.url, affiliate);
  const card = (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-ink/5 transition-transform duration-300 hover:-translate-y-1">
      <div className="relative aspect-square overflow-hidden bg-cream-2">
        {p.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={p.image}
            alt={p.name}
            loading="lazy"
            className={`size-full object-cover transition-transform duration-500 group-hover:scale-105 ${p.soldOut ? "opacity-60 grayscale" : ""}`}
          />
        ) : (
          <span className="grid size-full place-items-center text-3xl text-ink/20" aria-hidden>◆</span>
        )}
        {p.soldOut ? (
          <span className="absolute left-2 top-2 rounded-full bg-ink px-2.5 py-1 text-[11px] font-bold text-cream shadow-sm">
            Sold out
          </span>
        ) : onSale ? (
          <span className="absolute left-2 top-2 rounded-full bg-coral px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
            Sale
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-3">
        {p.source && (
          <p className="text-[10px] font-semibold uppercase tracking-wide text-ink-soft/70">{p.source}</p>
        )}
        <h3 className="line-clamp-2 text-[13.5px] font-bold leading-snug text-ink">{p.name}</h3>
        {p.price && (
          <p className="mt-1 flex items-baseline gap-1.5">
            <span className={`text-[14px] font-bold ${onSale ? "text-coral" : "text-ink"}`}>{p.price}</span>
            {onSale && <span className="text-[12px] font-semibold text-ink-soft line-through">{p.compareAtPrice}</span>}
          </p>
        )}
      </div>
    </article>
  );

  return href ? (
    <Ext href={href} label={p.name} className="block h-full" onClick={onClick}>
      {card}
    </Ext>
  ) : (
    <div className="h-full">{card}</div>
  );
}
