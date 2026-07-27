"use client";

import { useEffect, useRef, useState } from "react";
import { api, ApiError } from "@/lib/api";
import { sourceFromUrl, type ShopProduct } from "@/lib/templates";

type Props = {
  open: boolean;
  onClose: () => void;
  editProduct?: ShopProduct | null;
  onSaved: (product: ShopProduct) => void;
};

const MAX_BYTES = 5 * 1024 * 1024;

const looksLikeUrl = (v: string) =>
  /^(https?:\/\/|www\.)/i.test(v.trim()) || /\.[a-z]{2,}(\/|$)/i.test(v.trim());

function newId(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return `p_${Date.now()}_${Math.random().toString(36).slice(2)}`;
  }
}

function XIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}
function Spinner() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className="animate-spin" aria-hidden>
      <path d="M12 3a9 9 0 1 0 9 9" />
    </svg>
  );
}

export default function AddProductModal({ open, onClose, editProduct, onSaved }: Props) {
  const isEdit = Boolean(editProduct);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [compareAtPrice, setCompareAtPrice] = useState("");
  const [description, setDescription] = useState("");
  const [url, setUrl] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [soldOut, setSoldOut] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [fetchingPreview, setFetchingPreview] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const previewReq = useRef(0);

  // Reset the form during render whenever the modal (re)opens — same pattern as AddContentModal.
  const resetKey = open ? (editProduct ? `edit-${editProduct.id}` : "new") : null;
  const [prevResetKey, setPrevResetKey] = useState<string | null>(null);
  if (resetKey !== prevResetKey) {
    setPrevResetKey(resetKey);
    if (resetKey !== null) {
      setError(null);
      setUploading(false);
      setFetchingPreview(false);
      if (editProduct) {
        setName(editProduct.name);
        setPrice(editProduct.price ?? "");
        setCompareAtPrice(editProduct.compareAtPrice ?? "");
        setDescription(editProduct.description ?? "");
        setUrl(editProduct.url ?? "");
        setImage(editProduct.image ?? null);
        setSoldOut(Boolean(editProduct.soldOut));
      } else {
        setName("");
        setPrice("");
        setCompareAtPrice("");
        setDescription("");
        setUrl("");
        setImage(null);
        setSoldOut(false);
      }
    }
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Pull an Open Graph thumbnail + title for a pasted product link. Only fills
  // fields the user left empty so it never clobbers manual entry.
  useEffect(() => {
    if (!open) return;
    const raw = url.trim();
    if (!looksLikeUrl(raw)) return;
    const reqId = ++previewReq.current;
    const timer = setTimeout(async () => {
      setFetchingPreview(true);
      try {
        const meta = await api.links.unfurl(raw);
        if (previewReq.current !== reqId) return;
        if (meta.image) setImage((cur) => cur ?? meta.image);
        if (meta.title) setName((cur) => (cur.trim() === "" ? meta.title! : cur));
        if (meta.price) setPrice((cur) => (cur.trim() === "" ? meta.price! : cur));
      } catch {
        /* keep manual entry as the fallback */
      } finally {
        if (previewReq.current === reqId) setFetchingPreview(false);
      }
    }, 600);
    return () => clearTimeout(timer);
  }, [open, url]);

  if (!open) return null;

  async function onPickImage(file: File | undefined) {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Use a JPEG, PNG or WebP image.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setError("Image too large — keep it under 5 MB.");
      return;
    }
    setError(null);
    setUploading(true);
    try {
      const { url: uploaded } = await api.links.uploadImage(file);
      setImage(uploaded);
    } catch (err) {
      setError(err instanceof ApiError ? err.body.message || "Upload failed" : "Network error");
    } finally {
      setUploading(false);
    }
  }

  // Explicit "re-fetch from the link" — overwrites price/image/name so a stale
  // (e.g. Amazon) price can be refreshed on demand.
  async function refreshFromLink() {
    const raw = url.trim();
    if (!looksLikeUrl(raw) || refreshing) return;
    setRefreshing(true);
    setError(null);
    try {
      const meta = await api.links.unfurl(raw);
      if (meta.price) setPrice(meta.price);
      if (meta.image) setImage(meta.image);
      if (meta.title && !name.trim()) setName(meta.title);
      if (!meta.price && !meta.image) setError("Couldn't read this page — the price may be hidden or blocked.");
    } catch {
      setError("Refresh failed — try again in a moment.");
    } finally {
      setRefreshing(false);
    }
  }

  const canSave = name.trim().length > 0 && !uploading && !saving;

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSave) return;
    const trimmedUrl = url.trim();
    const product: ShopProduct = {
      id: editProduct?.id ?? newId(),
      name: name.trim(),
      ...(price.trim() ? { price: price.trim() } : {}),
      ...(compareAtPrice.trim() ? { compareAtPrice: compareAtPrice.trim() } : {}),
      ...(description.trim() ? { description: description.trim() } : {}),
      ...(trimmedUrl ? { url: trimmedUrl } : {}),
      ...(image ? { image } : {}),
      ...(soldOut ? { soldOut: true } : {}),
      source: trimmedUrl ? sourceFromUrl(trimmedUrl) ?? undefined : image ? "local" : undefined,
    };
    setSaving(true);
    onSaved(product);
    setSaving(false);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-ink/40 p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={isEdit ? "Edit product" : "Add product"}
    >
      <div
        className="my-auto w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-ink/8 px-6 py-5">
          <h2 className="font-display text-lg font-bold text-ink">{isEdit ? "Edit product" : "Add product"}</h2>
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

        <form onSubmit={onSubmit} className="flex flex-col gap-4 p-6">
          {/* Paste a product link — Amazon / Shopify / a Facebook ad … */}
          <div className="flex items-center gap-2 rounded-2xl bg-ink/5 px-4 py-3">
            <div className="min-w-0 flex-1">
              <label htmlFor="product-url" className="block text-[11px] font-semibold text-ink-soft">
                Product link — optional
              </label>
              <input
                id="product-url"
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Paste an Amazon, Shopify or ad link"
                className="w-full bg-transparent text-sm font-medium text-ink outline-none"
              />
            </div>
            {looksLikeUrl(url) && (
              <button
                type="button"
                onClick={refreshFromLink}
                disabled={refreshing}
                title="Refresh price & image from the link"
                aria-label="Refresh price and image from the link"
                className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-ink shadow-sm ring-1 ring-ink/10 transition-colors hover:bg-ink/5 disabled:opacity-50"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={refreshing ? "animate-spin" : ""} aria-hidden>
                  <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                  <path d="M21 3v6h-6" />
                </svg>
              </button>
            )}
          </div>

          {/* Image: uploaded thumbnail (from a link) or a local photo. */}
          <div className="flex items-center gap-3">
            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={(e) => { onPickImage(e.target.files?.[0]); e.target.value = ""; }}
            />
            {image ? (
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image} alt="" className="size-16 rounded-xl object-cover shadow-card" />
                <button
                  type="button"
                  onClick={() => setImage(null)}
                  aria-label="Remove image"
                  className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-ink text-cream shadow"
                >
                  <XIcon />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="grid size-16 place-items-center rounded-xl border border-dashed border-ink/20 text-ink-soft transition-colors hover:border-ink/40 hover:text-ink"
                aria-label="Upload a photo"
              >
                {uploading || fetchingPreview ? <Spinner /> : (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z" />
                    <circle cx="12" cy="13" r="3.5" />
                  </svg>
                )}
              </button>
            )}
            <div>
              <p className="text-xs font-semibold text-ink">Product photo</p>
              <p className="text-[11px] text-ink-soft">
                {fetchingPreview ? "Fetching from the link…" : "Upload your own, or we grab it from the link"}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-ink/5 px-4 py-3">
            <label htmlFor="product-name" className="block text-[11px] font-semibold text-ink-soft">Product name</label>
            <input
              id="product-name"
              type="text"
              maxLength={120}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="NEEWER 50 in 1 Action Camera Kit"
              className="w-full bg-transparent text-sm font-semibold text-ink outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-ink/5 px-4 py-3">
              <label htmlFor="product-price" className="block text-[11px] font-semibold text-ink-soft">Price — optional</label>
              <input
                id="product-price"
                type="text"
                maxLength={40}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="$31.94"
                className="w-full bg-transparent text-sm font-semibold text-ink outline-none"
              />
            </div>
            <div className="rounded-2xl bg-ink/5 px-4 py-3">
              <label htmlFor="product-compare" className="block text-[11px] font-semibold text-ink-soft">Was — optional</label>
              <input
                id="product-compare"
                type="text"
                maxLength={40}
                value={compareAtPrice}
                onChange={(e) => setCompareAtPrice(e.target.value)}
                placeholder="$49.99"
                className="w-full bg-transparent text-sm font-semibold text-ink outline-none"
              />
            </div>
          </div>

          <label className="flex items-center justify-between gap-3 rounded-2xl bg-ink/5 px-4 py-3">
            <span>
              <span className="block text-sm font-semibold text-ink">Sold out</span>
              <span className="block text-[11px] text-ink-soft">Show the product but mark it unavailable</span>
            </span>
            <input
              type="checkbox"
              checked={soldOut}
              onChange={(e) => setSoldOut(e.target.checked)}
              className="size-5 accent-primary"
            />
          </label>

          <div className="rounded-2xl bg-ink/5 px-4 py-3">
            <label htmlFor="product-desc" className="block text-[11px] font-semibold text-ink-soft">Description — optional</label>
            <textarea
              id="product-desc"
              rows={2}
              maxLength={400}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="A short pitch for this product"
              className="w-full resize-none bg-transparent text-sm font-medium text-ink outline-none"
            />
          </div>

          {error && <p role="alert" className="text-xs font-semibold text-coral">{error}</p>}

          <button
            type="submit"
            disabled={!canSave}
            className="h-12 w-full rounded-full bg-primary text-sm font-semibold text-white transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isEdit ? "Save changes" : "Add product"}
          </button>
        </form>
      </div>
    </div>
  );
}
