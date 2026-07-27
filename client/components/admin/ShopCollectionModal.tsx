"use client";

import { useEffect, useState } from "react";
import type { ShopCollection, ShopProduct } from "@/lib/templates";
import AddProductModal from "./AddProductModal";

type Props = {
  open: boolean;
  onClose: () => void;
  collection: ShopCollection;
  onSave: (collection: ShopCollection) => void;
};

export default function ShopCollectionModal({ open, onClose, collection, onSave }: Props) {
  const [name, setName] = useState(collection.name);
  const [products, setProducts] = useState<ShopProduct[]>(collection.products);
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState<ShopProduct | null>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  // Re-seed local state each time we open on a (possibly different) collection.
  const resetKey = open ? collection.id : null;
  const [prevResetKey, setPrevResetKey] = useState<string | null>(null);
  if (resetKey !== prevResetKey) {
    setPrevResetKey(resetKey);
    if (resetKey !== null) {
      setName(collection.name);
      setProducts(collection.products);
    }
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  function upsertProduct(saved: ShopProduct) {
    setProducts((prev) => {
      const exists = prev.some((p) => p.id === saved.id);
      return exists ? prev.map((p) => (p.id === saved.id ? saved : p)) : [...prev, saved];
    });
  }

  function onDrop(target: number) {
    if (dragIndex === null || dragIndex === target) {
      setDragIndex(null);
      return;
    }
    const next = [...products];
    const [moved] = next.splice(dragIndex, 1);
    next.splice(target, 0, moved);
    setProducts(next);
    setDragIndex(null);
  }

  function save() {
    onSave({ ...collection, name: name.trim() || "Untitled collection", products });
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink/40 p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Edit collection"
    >
      <div
        className="my-auto flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-ink/8 px-6 py-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              aria-label="Back"
              className="grid size-9 place-items-center rounded-full bg-ink/5 text-ink transition-colors hover:bg-ink/10"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <h2 className="font-display text-lg font-bold text-ink">Your Collection</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-9 shrink-0 place-items-center rounded-full bg-ink/5 text-ink transition-colors hover:bg-ink/10"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Products */}
        <div className="min-h-0 flex-1 overflow-y-auto p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-display text-base font-bold text-ink">Products</p>
              <p className="text-sm text-ink-soft">Drag to reorder products</p>
            </div>
            <button
              type="button"
              onClick={() => { setEditProduct(null); setProductModalOpen(true); }}
              className="flex items-center gap-1.5 rounded-full border border-ink/15 px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-ink/5"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M12 5v14M5 12h14" />
              </svg>
              Add
            </button>
          </div>

          {products.length === 0 ? (
            <div className="mt-10 flex flex-col items-center text-center">
              <p className="max-w-xs font-display text-base font-bold leading-snug">No products yet.</p>
              <p className="mt-1 max-w-xs text-sm text-ink-soft">
                Paste a product link or upload a photo to start selling.
              </p>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {products.map((p, i) => (
                <div
                  key={p.id}
                  draggable
                  onDragStart={() => setDragIndex(i)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => onDrop(i)}
                  onDragEnd={() => setDragIndex(null)}
                  className={`group relative cursor-grab overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-ink/5 transition-opacity active:cursor-grabbing ${
                    dragIndex === i ? "opacity-40" : ""
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => { setEditProduct(p); setProductModalOpen(true); }}
                    className="block w-full text-left"
                  >
                    <div className="relative aspect-square overflow-hidden bg-cream-2">
                      {p.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={p.image} alt={p.name} className="size-full object-cover" />
                      ) : (
                        <span className="grid size-full place-items-center text-2xl text-ink/20" aria-hidden>◆</span>
                      )}
                      {p.price && (
                        <span className="absolute left-2 top-2 rounded-full bg-sun px-2 py-0.5 text-[11px] font-bold text-ink shadow-sm">
                          {p.price}
                        </span>
                      )}
                    </div>
                    <div className="p-2.5">
                      {p.source && (
                        <p className="text-[10px] font-semibold uppercase tracking-wide text-ink-soft/70">{p.source}</p>
                      )}
                      <p className="truncate text-[13px] font-bold text-ink">{p.name}</p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setProducts((prev) => prev.filter((x) => x.id !== p.id))}
                    aria-label={`Remove ${p.name}`}
                    className="absolute right-2 top-2 grid size-6 place-items-center rounded-full bg-ink/70 text-cream opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center gap-3 border-t border-ink/8 px-6 py-4">
          <div className="min-w-0 flex-1 rounded-2xl bg-ink/5 px-4 py-2.5">
            <label htmlFor="collection-title-edit" className="block text-[12px] font-medium text-ink-soft">
              Collection title
            </label>
            <input
              id="collection-title-edit"
              type="text"
              value={name}
              maxLength={80}
              onChange={(e) => setName(e.target.value)}
              placeholder="Collection title"
              className="w-full bg-transparent text-sm font-semibold text-ink outline-none placeholder:text-ink-soft/50"
            />
          </div>
          <button
            type="button"
            onClick={save}
            className="shrink-0 rounded-full bg-primary px-8 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Save
          </button>
        </div>
      </div>

      <AddProductModal
        open={productModalOpen}
        onClose={() => setProductModalOpen(false)}
        editProduct={editProduct}
        onSaved={upsertProduct}
      />
    </div>
  );
}
