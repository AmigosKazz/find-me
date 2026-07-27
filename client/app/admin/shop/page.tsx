"use client";

import { useState } from "react";
import AddToShopModal from "@/components/admin/AddToShopModal";
import ShopCollectionModal from "@/components/admin/ShopCollectionModal";
import ProductEditModal from "@/components/admin/AddProductModal";
import PhonePreview from "@/components/admin/design/PhonePreview";
import { useAdmin } from "../AdminContext";
import { api, toPublicLinks, type UserInfo } from "@/lib/api";
import type { ShopCollection, ShopProduct, TemplateData } from "@/lib/templates";

function newId(prefix: string): string {
  try {
    return crypto.randomUUID();
  } catch {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2)}`;
  }
}

function PlusIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
function DragDots() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <circle cx="9" cy="6" r="1.6" /><circle cx="15" cy="6" r="1.6" />
      <circle cx="9" cy="12" r="1.6" /><circle cx="15" cy="12" r="1.6" />
      <circle cx="9" cy="18" r="1.6" /><circle cx="15" cy="18" r="1.6" />
    </svg>
  );
}
function ShareIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 15V3m0 0 4 4m-4-4L8 7" />
      <path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7" />
    </svg>
  );
}
function TrashIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
    </svg>
  );
}

function Toggle({ on, onChange, label }: { on: boolean; onChange: () => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors ${on ? "bg-primary" : "bg-ink/20"}`}
    >
      <span
        className={`size-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${on ? "translate-x-5" : "translate-x-0"}`}
      />
    </button>
  );
}

export default function ShopPage() {
  const { user, setUser, pendingAvatarUrl, links } = useAdmin();
  const td = user.templateData ?? {};
  const collections = td.collections ?? [];
  const shopProducts = td.shopProducts ?? [];

  const affiliate = td.affiliate ?? {};

  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState<ShopCollection | null>(null);
  const [editingProduct, setEditingProduct] = useState<ShopProduct | null>(null);
  const [drag, setDrag] = useState<{ kind: "collection" | "product"; index: number } | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<{ kind: "collection" | "product"; id: string; name: string } | null>(null);

  function persist(patch: Partial<TemplateData>) {
    const optimistic: UserInfo = {
      ...user,
      templateData: { ...td, ...patch },
    };
    setUser(optimistic);
    api.updateProfile({ templateData: optimistic.templateData }).then(setUser).catch(() => {});
  }

  function createCollection(title: string) {
    const collection: ShopCollection = { id: newId("c"), name: title, products: [], active: true };
    persist({ collections: [...collections, collection] });
    setEditing(collection);
  }

  function saveCollection(saved: ShopCollection) {
    const exists = collections.some((c) => c.id === saved.id);
    persist({
      collections: exists
        ? collections.map((c) => (c.id === saved.id ? saved : c))
        : [...collections, saved],
    });
  }

  function addStandaloneProduct(product: ShopProduct) {
    persist({ shopProducts: [...shopProducts, { ...product, active: true }] });
  }

  function saveProduct(saved: ShopProduct) {
    persist({ shopProducts: shopProducts.map((p) => (p.id === saved.id ? saved : p)) });
  }

  function onDrop(kind: "collection" | "product", target: number) {
    if (!drag || drag.kind !== kind || drag.index === target) {
      setDrag(null);
      return;
    }
    if (kind === "collection") {
      const next = [...collections];
      const [moved] = next.splice(drag.index, 1);
      next.splice(target, 0, moved);
      persist({ collections: next });
    } else {
      const next = [...shopProducts];
      const [moved] = next.splice(drag.index, 1);
      next.splice(target, 0, moved);
      persist({ shopProducts: next });
    }
    setDrag(null);
  }

  function shareCollection(id: string) {
    const url = typeof window !== "undefined"
      ? `${window.location.origin}/${user.username}/shop/${id}`
      : "";
    navigator.clipboard?.writeText(url).catch(() => {});
  }

  function runDelete() {
    if (!confirmDelete) return;
    if (confirmDelete.kind === "collection") {
      persist({ collections: collections.filter((x) => x.id !== confirmDelete.id) });
    } else {
      persist({ shopProducts: shopProducts.filter((x) => x.id !== confirmDelete.id) });
    }
    setConfirmDelete(null);
  }

  function setAmazonTag(value: string) {
    const tag = value.trim();
    persist({ affiliate: { ...affiliate, amazonTag: tag || undefined } });
  }

  const isEmpty = collections.length === 0 && shopProducts.length === 0;

  return (
    <div className="flex h-full flex-col lg:flex-row lg:overflow-hidden">
      {/* Left: shop editor (scrolls) */}
      <div className="flex flex-1 flex-col items-center gap-8 overflow-y-auto px-8 py-12">
        <div className="w-full max-w-xl">
          <button
            type="button"
            onClick={() => setAddOpen(true)}
            className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-white shadow-pop transition-transform duration-200 hover:scale-[1.01] active:scale-[0.99]"
          >
            <PlusIcon />
            Add
          </button>

          {/* Collection cards */}
          {collections.length > 0 && (
            <div className="mt-6 flex flex-col gap-4">
              {collections.map((c, i) => {
                const visible = c.active !== false;
                const thumbs = c.products.filter((p) => p.image).slice(0, 4);
                return (
                  <div
                    key={c.id}
                    draggable
                    onDragStart={() => setDrag({ kind: "collection", index: i })}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => onDrop("collection", i)}
                    onDragEnd={() => setDrag(null)}
                    className={`rounded-3xl bg-white p-3 shadow-card ring-1 ring-ink/5 transition-opacity ${
                      drag?.kind === "collection" && drag.index === i ? "opacity-40" : ""
                    } ${visible ? "" : "opacity-70"}`}
                  >
                    <button
                      type="button"
                      onClick={() => setEditing(c)}
                      className="relative block w-full overflow-hidden rounded-2xl bg-ink/5 text-ink-soft transition-colors hover:bg-ink/[0.08]"
                    >
                      <span className="absolute left-3 top-3 z-10 text-ink-soft/50" aria-hidden><DragDots /></span>
                      {thumbs.length > 0 ? (
                        <span className="grid grid-cols-4 gap-1 p-1">
                          {thumbs.map((p) => (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img key={p.id} src={p.image} alt="" className="aspect-square w-full rounded-lg object-cover" />
                          ))}
                        </span>
                      ) : (
                        <span className="flex min-h-[180px] items-center justify-center text-base font-semibold">
                          Add products to collection +
                        </span>
                      )}
                    </button>

                    <div className="flex items-end justify-between gap-3 px-2 pt-3">
                      <div className="min-w-0">
                        <p className="truncate font-display text-base font-bold text-ink">{c.name}</p>
                        <div className="mt-1 text-xs font-semibold text-ink-soft">
                          <span>{c.products.length} Product{c.products.length === 1 ? "" : "s"}</span>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <button type="button" onClick={() => shareCollection(c.id)} aria-label={`Copy link to ${c.name}`} className="grid size-9 place-items-center rounded-full text-ink-soft transition-colors hover:bg-ink/5 hover:text-ink">
                          <ShareIcon />
                        </button>
                        <button type="button" onClick={() => setConfirmDelete({ kind: "collection", id: c.id, name: c.name })} aria-label={`Delete ${c.name}`} className="grid size-9 place-items-center rounded-full text-ink-soft transition-colors hover:bg-coral/10 hover:text-coral">
                          <TrashIcon />
                        </button>
                        <Toggle
                          on={visible}
                          label={`Show ${c.name} on your page`}
                          onChange={() => persist({ collections: collections.map((x) => (x.id === c.id ? { ...x, active: !visible } : x)) })}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Standalone linked products */}
          {shopProducts.length > 0 && (
            <div className="mt-4 flex flex-col gap-4">
              {shopProducts.map((p, i) => {
                const visible = p.active !== false;
                return (
                  <div
                    key={p.id}
                    draggable
                    onDragStart={() => setDrag({ kind: "product", index: i })}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => onDrop("product", i)}
                    onDragEnd={() => setDrag(null)}
                    className={`flex items-center gap-4 rounded-3xl bg-white p-3 shadow-card ring-1 ring-ink/5 transition-opacity ${
                      drag?.kind === "product" && drag.index === i ? "opacity-40" : ""
                    } ${visible ? "" : "opacity-70"}`}
                  >
                    <button type="button" onClick={() => setEditingProduct(p)} className="flex min-w-0 flex-1 items-center gap-4 text-left">
                      <span className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-cream-2">
                        {p.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={p.image} alt="" className="size-full object-cover" />
                        ) : (
                          <span className="text-xl text-ink/20" aria-hidden>◆</span>
                        )}
                      </span>
                      <span className="min-w-0">
                        {p.source && <span className="block text-[10px] font-semibold uppercase tracking-wide text-ink-soft/70">{p.source}</span>}
                        <span className="block truncate font-display text-sm font-bold text-ink">{p.name}</span>
                        {p.price && <span className="block text-xs font-bold text-ink-soft">{p.price}</span>}
                      </span>
                    </button>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button type="button" onClick={() => setConfirmDelete({ kind: "product", id: p.id, name: p.name })} aria-label={`Delete ${p.name}`} className="grid size-9 place-items-center rounded-full text-ink-soft transition-colors hover:bg-coral/10 hover:text-coral">
                        <TrashIcon />
                      </button>
                      <Toggle
                        on={visible}
                        label={`Show ${p.name} on your page`}
                        onChange={() => persist({ shopProducts: shopProducts.map((x) => (x.id === p.id ? { ...x, active: !visible } : x)) })}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {isEmpty && (
            <div className="mt-16 flex flex-col items-center text-center">
              <p className="max-w-sm font-display text-lg font-bold leading-snug">Turn your page into a storefront.</p>
              <p className="mt-1 max-w-sm text-sm text-ink-soft">
                Tap Add to create a collection or drop in a single linked product.
              </p>
            </div>
          )}

          {/* Affiliate settings */}
          {!isEmpty && (
            <div className="mt-8 rounded-3xl bg-white p-5 shadow-card ring-1 ring-ink/5">
              <p className="font-display text-sm font-bold text-ink">Amazon Associates</p>
              <p className="mt-1 text-xs text-ink-soft">
                Add your tracking id — it&apos;s appended to every Amazon link so you earn commission.
              </p>
              <div className="mt-3 rounded-2xl bg-ink/5 px-4 py-3">
                <label htmlFor="amazon-tag" className="block text-[11px] font-semibold text-ink-soft">Associates tag</label>
                <input
                  id="amazon-tag"
                  type="text"
                  defaultValue={affiliate.amazonTag ?? ""}
                  onBlur={(e) => setAmazonTag(e.target.value)}
                  placeholder="yourtag-20"
                  className="w-full bg-transparent text-sm font-semibold text-ink outline-none"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right: live preview */}
      <div className="hidden shrink-0 border-l border-ink/10 bg-cream-2/40 lg:flex lg:w-[460px]">
        <div className="flex h-full w-full items-center justify-center px-6 py-8">
          <PhonePreview
            user={pendingAvatarUrl ? { ...user, avatarUrl: pendingAvatarUrl } : user}
            theme={user.theme}
            profileType={user.profileType}
            links={toPublicLinks(links)}
          />
        </div>
      </div>

      <AddToShopModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onCreateCollection={createCollection}
        onAddProduct={addStandaloneProduct}
      />

      {editing && (
        <ShopCollectionModal
          open
          collection={editing}
          onClose={() => setEditing(null)}
          onSave={saveCollection}
        />
      )}

      <ProductEditModal
        open={editingProduct !== null}
        editProduct={editingProduct}
        onClose={() => setEditingProduct(null)}
        onSaved={saveProduct}
      />

      {confirmDelete && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/40 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Confirm delete"
          onClick={() => setConfirmDelete(null)}
        >
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-pop" onClick={(e) => e.stopPropagation()}>
            <p className="font-display text-lg font-bold text-ink">
              Delete {confirmDelete.kind === "collection" ? "collection" : "product"}?
            </p>
            <p className="mt-1.5 text-sm text-ink-soft">
              &ldquo;{confirmDelete.name}&rdquo; will be removed from your shop. This can&apos;t be undone.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="h-11 flex-1 rounded-full bg-ink/5 text-sm font-semibold text-ink transition-colors hover:bg-ink/10"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={runDelete}
                className="h-11 flex-1 rounded-full bg-coral text-sm font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
