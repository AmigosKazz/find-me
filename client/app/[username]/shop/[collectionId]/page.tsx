import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { PublicProfile } from "@/lib/api";
import { applyAffiliate, type ShopCollection } from "@/lib/templates";

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:8085";

type Params = { params: Promise<{ username: string; collectionId: string }> };

/** Server-side profile fetch — goes straight to the backend (Next rewrites only
 *  apply to inbound requests, not outbound fetches). */
async function fetchProfile(username: string): Promise<PublicProfile | null> {
  try {
    const res = await fetch(`${BACKEND_URL}/api/public/${encodeURIComponent(username)}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    return (await res.json()) as PublicProfile;
  } catch {
    return null;
  }
}

/** The visible collection (active, with active products only) or null. */
function findCollection(profile: PublicProfile | null, id: string): ShopCollection | null {
  const collection = (profile?.templateData?.collections ?? []).find(
    (c) => c.id === id && c.active !== false,
  );
  if (!collection) return null;
  return { ...collection, products: collection.products.filter((p) => p.active !== false) };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { username, collectionId } = await params;
  const collection = findCollection(await fetchProfile(username), collectionId);
  if (!collection) return { title: "Shop · find-me" };

  const cover = collection.products.find((p) => p.image)?.image;
  const count = collection.products.length;
  const title = `${collection.name} · @${username}`;
  const description = `${count} product${count === 1 ? "" : "s"} — shop @${username} on find-me`;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: cover ? [{ url: cover }] : undefined,
    },
    twitter: {
      card: cover ? "summary_large_image" : "summary",
      title,
      description,
      images: cover ? [cover] : undefined,
    },
  };
}

export default async function CollectionPage({ params }: Params) {
  const { username, collectionId } = await params;
  const profile = await fetchProfile(username);
  const collection = findCollection(profile, collectionId);
  if (!profile || !collection) notFound();

  const affiliate = profile.templateData?.affiliate;
  const count = collection.products.length;

  return (
    <main className="min-h-dvh bg-cream">
      <div className="mx-auto w-full max-w-2xl px-5 pb-16">
        {/* top bar */}
        <div className="flex items-center justify-between py-4">
          <Link
            href={`/${username}`}
            className="flex items-center gap-2 rounded-full bg-white px-3 py-2 text-sm font-semibold text-ink shadow-sm ring-1 ring-ink/5 transition-colors hover:bg-ink/5"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="m15 18-6-6 6-6" />
            </svg>
            @{username}
          </Link>
          <span className="font-logo text-sm font-bold text-ink-soft">find-me</span>
        </div>

        <header className="pb-6 pt-2 text-center">
          <h1 className="font-hero text-3xl font-bold text-ink">{collection.name}</h1>
          <p className="mt-1 text-sm font-semibold text-ink-soft">
            {count} Product{count === 1 ? "" : "s"}
          </p>
        </header>

        {count === 0 ? (
          <p className="py-12 text-center text-sm font-semibold text-ink-soft">
            This collection is empty.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {collection.products.map((p) => {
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
                    <h2 className="line-clamp-2 text-[13.5px] font-bold leading-snug text-ink">{p.name}</h2>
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
                <a key={p.id} href={href} target="_blank" rel="noopener noreferrer" aria-label={p.name} className="block h-full">
                  {card}
                </a>
              ) : (
                <div key={p.id} className="h-full">{card}</div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
