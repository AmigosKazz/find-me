"use client";

import { useEffect, useState } from "react";
import type { ShopProduct } from "@/lib/templates";
import AddProductModal from "./AddProductModal";

type Props = {
  open: boolean;
  onClose: () => void;
  /** Create an empty collection with this title, then open its editor. */
  onCreateCollection: (title: string) => void;
  /** Add a standalone linked product to the shop. */
  onAddProduct: (product: ShopProduct) => void;
};

function CollectionIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}
function TagIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12.6 2.6 21 11a2 2 0 0 1 0 2.8l-7.2 7.2a2 2 0 0 1-2.8 0L2.6 12.6A2 2 0 0 1 2 11.2V4a2 2 0 0 1 2-2h7.2a2 2 0 0 1 1.4.6Z" />
      <circle cx="7" cy="7" r="1.5" fill="#7c3aed" stroke="none" />
    </svg>
  );
}
function ChevronRight() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-ink-soft/60" aria-hidden>
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export default function AddToShopModal({ open, onClose, onCreateCollection, onAddProduct }: Props) {
  const [view, setView] = useState<"choose" | "collection">("choose");
  const [title, setTitle] = useState("");
  const [productOpen, setProductOpen] = useState(false);

  // Reset to the chooser each time the modal opens.
  const [prevOpen, setPrevOpen] = useState(false);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setView("choose");
      setTitle("");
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

  function continueCollection() {
    onCreateCollection(title.trim() || "Untitled collection");
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink/40 p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Add to your shop"
    >
      <div
        className="my-auto flex min-h-[420px] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2 px-6 py-5">
          <div className="flex items-center gap-2">
            {view === "collection" && (
              <button
                type="button"
                onClick={() => setView("choose")}
                aria-label="Back"
                className="grid size-9 place-items-center rounded-full bg-ink/5 text-ink transition-colors hover:bg-ink/10"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
            )}
            <h2 className="font-display text-2xl font-bold text-ink">
              {view === "choose" ? "Add to your Shop" : "Create a new collection"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-9 place-items-center rounded-full bg-ink/5 text-ink transition-colors hover:bg-ink/10"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {view === "choose" ? (
          <div className="flex flex-col gap-4 border-t border-ink/8 p-6">
            <button
              type="button"
              onClick={() => setView("collection")}
              className="flex items-center gap-5 rounded-2xl bg-ink/[0.04] p-5 text-left transition-colors hover:bg-ink/[0.07]"
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white shadow-card">
                <CollectionIcon />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                  Collection <span className="size-2 rounded-full bg-[#c026d3]" aria-hidden />
                </span>
                <span className="block text-sm text-ink-soft">Organize linked products into a collection</span>
              </span>
              <ChevronRight />
            </button>

            <button
              type="button"
              onClick={() => setProductOpen(true)}
              className="flex items-center gap-5 rounded-2xl bg-ink/[0.04] p-5 text-left transition-colors hover:bg-ink/[0.07]"
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white shadow-card">
                <TagIcon />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-lg font-bold text-ink">Linked product</span>
                <span className="block text-sm text-ink-soft">Add a linked product to your shop</span>
              </span>
              <ChevronRight />
            </button>
          </div>
        ) : (
          <div className="flex flex-1 flex-col border-t border-ink/8">
            <div className="flex-1 p-6">
              <div className="rounded-2xl border-2 border-ink bg-ink/[0.03] px-5 py-4">
                <label htmlFor="collection-title" className="block text-[13px] font-medium text-ink-soft">
                  Collection title
                </label>
                <input
                  id="collection-title"
                  type="text"
                  autoFocus
                  maxLength={80}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") continueCollection(); }}
                  className="mt-1 w-full bg-transparent text-base font-semibold text-ink outline-none"
                />
              </div>
            </div>
            <div className="flex justify-end border-t border-ink/8 px-6 py-4">
              <button
                type="button"
                onClick={continueCollection}
                className="rounded-full bg-primary px-8 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                Continue
              </button>
            </div>
          </div>
        )}
      </div>

      <AddProductModal
        open={productOpen}
        onClose={() => setProductOpen(false)}
        onSaved={(product) => { onAddProduct(product); setProductOpen(false); onClose(); }}
      />
    </div>
  );
}
