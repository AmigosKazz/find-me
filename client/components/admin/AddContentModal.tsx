"use client";

import { useEffect, useRef, useState } from "react";
import { api, ApiError, type BlockType, type LinkItem } from "@/lib/api";
import { ADD_CATEGORIES, ADD_ITEMS, type AddCategory, type AddItem } from "./linkTypes";

type Props = {
  open: boolean;
  onClose: () => void;
  editLink?: LinkItem | null;
  onSaved: (link: LinkItem) => void;
};

const MAX_BYTES = 5 * 1024 * 1024;
const MAX_GALLERY = 10;

const looksLikeUrl = (v: string) =>
  /^(https?:\/\/|www\.|mailto:)/i.test(v.trim()) || /\.[a-z]{2,}(\/|$)/i.test(v.trim());

function titleFromUrl(url: string): string {
  try {
    const host = new URL(url.startsWith("http") ? url : `https://${url}`).hostname.replace(/^www\./, "");
    const name = host.split(".")[0];
    return name.charAt(0).toUpperCase() + name.slice(1);
  } catch {
    return "My link";
  }
}

function PlusIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
function XIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}
function ChevronRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-ink-soft/50" aria-hidden>
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

const FORM_TITLES: Record<BlockType, string> = {
  link: "Add link",
  gallery: "Add gallery",
  booking: "Add booking",
  map: "Add map",
};

export default function AddContentModal({ open, onClose, editLink, onSaved }: Props) {
  const isEdit = Boolean(editLink);
  const [view, setView] = useState<"browse" | BlockType>("browse");
  const [category, setCategory] = useState<AddCategory | "all">("suggested");
  const [paste, setPaste] = useState("");
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [placeholder, setPlaceholder] = useState("https://your-site.com");
  const [thumbnail, setThumbnail] = useState<string | null>(null);
  const [subtitle, setSubtitle] = useState<string | null>(null);
  const [images, setImages] = useState<string[]>([]);
  const [uploadingCount, setUploadingCount] = useState(0);
  const [address, setAddress] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [fetchingPreview, setFetchingPreview] = useState(false);
  const thumbInputRef = useRef<HTMLInputElement | null>(null);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);
  const previewReq = useRef(0);

  // Reset the form whenever the modal (re)opens — done during render per
  // https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes
  const resetKey = open ? (editLink ? `edit-${editLink.id}` : "new") : null;
  const [prevResetKey, setPrevResetKey] = useState<string | null>(null);
  if (resetKey !== prevResetKey) {
    setPrevResetKey(resetKey);
    if (resetKey !== null) {
      setError(null);
      setPaste("");
      setUploadingCount(0);
      if (editLink) {
        setView(editLink.type);
        setTitle(editLink.title);
        setUrl(editLink.url ?? "");
        setThumbnail(editLink.data?.thumbnail ?? null);
        setSubtitle(editLink.data?.subtitle ?? null);
        setImages(editLink.data?.images ?? []);
        setAddress(editLink.data?.address ?? "");
      } else {
        setView("browse");
        setCategory("suggested");
        setTitle("");
        setUrl("");
        setThumbnail(null);
        setSubtitle(null);
        setImages([]);
        setAddress("");
      }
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

  // Auto-fetch Open Graph metadata for a pasted link (debounced). Only fills
  // empty/auto-derived fields so it never clobbers what the user typed, and
  // stays silent on failure — the manual thumbnail upload remains the fallback.
  useEffect(() => {
    if (!open || isEdit || view !== "link") return;
    const raw = url.trim();
    if (!looksLikeUrl(raw)) return;
    const reqId = ++previewReq.current;
    const timer = setTimeout(async () => {
      setFetchingPreview(true);
      try {
        const meta = await api.links.unfurl(raw);
        if (previewReq.current !== reqId) return;
        const img = meta.image;
        if (img) setThumbnail((cur) => cur ?? img);
        const fetchedTitle = meta.title;
        if (fetchedTitle) {
          setTitle((cur) => (cur.trim() === "" || cur === titleFromUrl(raw) ? fetchedTitle : cur));
        }
        const fetchedSubtitle = meta.subtitle;
        if (fetchedSubtitle) setSubtitle((cur) => cur ?? fetchedSubtitle);
      } catch {
        /* fallback: keep manual entry */
      } finally {
        if (previewReq.current === reqId) setFetchingPreview(false);
      }
    }, 600);
    return () => clearTimeout(timer);
  }, [open, isEdit, view, url]);

  if (!open) return null;

  function pickBlock(type: BlockType) {
    setError(null);
    if (type === "gallery") setTitle("My gallery");
    if (type === "booking") { setTitle("Book a time with me"); setPlaceholder("https://calendly.com/yourname/30min"); }
    if (type === "map") setTitle("Find me here");
    setView(type);
  }

  function pickItem(item: AddItem) {
    setError(null);
    if (item.kind === "block" && item.block) {
      pickBlock(item.block);
      return;
    }
    setTitle(item.id === "website" ? "" : item.label);
    setUrl(item.urlPrefix ?? "");
    setPlaceholder(item.placeholder ?? "https://your-site.com");
    setView("link");
  }

  function onPasteSubmit(e: React.FormEvent) {
    e.preventDefault();
    const v = paste.trim();
    if (!v) return;
    setUrl(v);
    setTitle(titleFromUrl(v));
    setPlaceholder("https://your-site.com");
    setError(null);
    setView("link");
  }

  function validImage(file: File): string | null {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      return "Use a JPEG, PNG or WebP image.";
    }
    if (file.size > MAX_BYTES) {
      return "Image too large — keep it under 5 MB.";
    }
    return null;
  }

  async function onPickThumbnail(file: File | undefined) {
    if (!file) return;
    const problem = validImage(file);
    if (problem) { setError(problem); return; }
    setError(null);
    setUploadingCount((c) => c + 1);
    try {
      const { url: uploaded } = await api.links.uploadImage(file);
      setThumbnail(uploaded);
    } catch (err) {
      setError(err instanceof ApiError ? err.body.message || "Upload failed" : "Network error");
    } finally {
      setUploadingCount((c) => c - 1);
    }
  }

  async function onPickGallery(list: FileList | null) {
    if (!list || list.length === 0) return;
    const files = Array.from(list).slice(0, MAX_GALLERY - images.length);
    for (const file of files) {
      const problem = validImage(file);
      if (problem) { setError(problem); return; }
    }
    setError(null);
    setUploadingCount((c) => c + files.length);
    await Promise.all(
      files.map(async (file) => {
        try {
          const { url: uploaded } = await api.links.uploadImage(file);
          setImages((prev) => (prev.length < MAX_GALLERY ? [...prev, uploaded] : prev));
        } catch (err) {
          setError(err instanceof ApiError ? err.body.message || "Upload failed" : "Network error");
        } finally {
          setUploadingCount((c) => c - 1);
        }
      }),
    );
  }

  const type: BlockType = view === "browse" ? "link" : view;
  const canSave =
    title.trim().length > 0 &&
    uploadingCount === 0 &&
    (type === "link" || type === "booking"
      ? url.trim().length > 0
      : type === "gallery"
        ? images.length > 0
        : address.trim().length > 0);

  async function onSave(e: React.FormEvent) {
    e.preventDefault();
    if (!canSave) return;
    setError(null);
    setSaving(true);
    const payload = {
      title: title.trim(),
      ...(type === "link" || type === "booking" ? { url: url.trim() } : {}),
      ...(type === "link"
        ? { data: { ...(thumbnail ? { thumbnail } : {}), ...(subtitle ? { subtitle } : {}) } }
        : {}),
      ...(type === "gallery" ? { data: { images } } : {}),
      ...(type === "map" ? { data: { address: address.trim() } } : {}),
    };
    try {
      const saved = isEdit && editLink
        ? await api.links.update(editLink.id, payload)
        : await api.links.create({ ...payload, type });
      onSaved(saved);
      onClose();
    } catch (err) {
      setError(err instanceof ApiError ? err.body.message || "Could not save" : "Network error");
    } finally {
      setSaving(false);
    }
  }

  const headerTitle = isEdit
    ? `Edit ${view === "link" ? "link" : view}`
    : view === "browse"
      ? "Add"
      : FORM_TITLES[view];

  const searchQuery = paste.trim().toLowerCase();
  const searching = searchQuery.length > 0 && !looksLikeUrl(paste);
  const visibleItems = searching
    ? ADD_ITEMS.filter(
        (it) => it.label.toLowerCase().includes(searchQuery) || it.desc.toLowerCase().includes(searchQuery),
      )
    : category === "all"
      ? ADD_ITEMS
      : category === "suggested"
        ? ADD_ITEMS.filter((it) => it.suggested)
        : ADD_ITEMS.filter((it) => it.category === category);
  const listLabel = searching ? "Results" : ADD_CATEGORIES.find((c) => c.id === category)?.label ?? "Suggested";

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink/40 p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={headerTitle}
    >
      <div
        className="my-auto w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-ink/8 px-6 py-5">
          <div className="flex items-center gap-2">
            {view !== "browse" && !isEdit && (
              <button
                type="button"
                onClick={() => setView("browse")}
                aria-label="Back"
                className="grid size-8 place-items-center rounded-full text-ink-soft transition-colors hover:bg-ink/5 hover:text-ink"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
            )}
            <h2 className="font-display text-lg font-bold text-ink">{headerTitle}</h2>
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

        {view === "browse" ? (
          <div className="flex h-[62vh] max-h-[560px]">
            {/* Category sidebar */}
            <aside className="w-[150px] shrink-0 space-y-0.5 overflow-y-auto border-r border-ink/8 p-2.5">
              {ADD_CATEGORIES.map((c) => {
                const active = !searching && category === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => { setCategory(c.id); setPaste(""); }}
                    className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-sm font-semibold transition-colors ${
                      active ? "bg-ink/[0.06] text-ink" : "text-ink-soft hover:bg-ink/[0.03] hover:text-ink"
                    }`}
                  >
                    <span className="grid size-[18px] place-items-center">{c.icon}</span>
                    <span className="truncate">{c.label}</span>
                  </button>
                );
              })}
            </aside>

            {/* Search + filtered list */}
            <div className="flex min-w-0 flex-1 flex-col">
              <form onSubmit={onPasteSubmit} className="p-4 pb-3">
                <div className="flex items-center gap-3 rounded-full border border-ink/10 bg-ink/[0.03] px-4 py-3 transition-colors focus-within:border-ink focus-within:bg-white">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-ink-soft" aria-hidden>
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" strokeLinecap="round" />
                  </svg>
                  <input
                    type="text"
                    autoFocus
                    value={paste}
                    onChange={(e) => setPaste(e.target.value)}
                    placeholder="Paste or search a link"
                    className="min-w-0 flex-1 bg-transparent text-sm font-medium text-ink outline-none placeholder:text-ink-soft/60"
                  />
                  {looksLikeUrl(paste) && (
                    <button
                      type="submit"
                      className="shrink-0 rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-cream transition-transform hover:scale-[1.03]"
                    >
                      Next
                    </button>
                  )}
                </div>
              </form>

              <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-4">
                <p className="mb-1 px-1 text-[11px] font-bold uppercase tracking-wider text-ink-soft/60">
                  {listLabel}
                </p>
                <div className="space-y-0.5">
                  {visibleItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => pickItem(item)}
                      className="flex w-full items-center gap-3 rounded-2xl px-2 py-2.5 text-left transition-colors hover:bg-ink/[0.04]"
                    >
                      <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${item.iconBg} ${item.iconColor}`}>
                        {item.icon}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-bold text-ink">{item.label}</span>
                        <span className="block truncate text-xs text-ink-soft">{item.desc}</span>
                      </span>
                      <ChevronRight />
                    </button>
                  ))}
                  {visibleItems.length === 0 && (
                    <p className="px-2 py-10 text-center text-sm text-ink-soft">
                      No matches. Try pasting the full link instead.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={onSave} className="flex flex-col gap-4 p-6">
            <div className="rounded-2xl bg-ink/5 px-4 py-3">
              <label htmlFor="content-title" className="block text-[11px] font-semibold text-ink-soft">Title</label>
              <input
                id="content-title"
                type="text"
                autoFocus
                maxLength={120}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="My content"
                className="w-full bg-transparent text-sm font-semibold text-ink outline-none"
              />
            </div>

            {(view === "link" || view === "booking") && (
              <div className="rounded-2xl bg-ink/5 px-4 py-3">
                <label htmlFor="content-url" className="block text-[11px] font-semibold text-ink-soft">
                  {view === "booking" ? "Scheduling link" : "URL"}
                </label>
                <input
                  id="content-url"
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder={view === "booking" ? "https://calendly.com/yourname/30min" : placeholder}
                  className="w-full bg-transparent text-sm font-medium text-ink outline-none"
                />
              </div>
            )}
            {view === "booking" && (
              <p className="px-1 text-[11px] leading-relaxed text-ink-soft">
                Paste your Calendly or Google Calendar appointment link — visitors will book straight
                into your free slots.
              </p>
            )}

            {view === "map" && (
              <div>
                <div className="rounded-2xl bg-ink/5 px-4 py-3">
                  <label htmlFor="content-address" className="block text-[11px] font-semibold text-ink-soft">Address or place</label>
                  <input
                    id="content-address"
                    type="text"
                    maxLength={500}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Antananarivo, Madagascar"
                    className="w-full bg-transparent text-sm font-medium text-ink outline-none"
                  />
                </div>
                {address.toLowerCase().includes("maps.app.goo.gl") ? (
                  <p className="mt-2 px-1 text-[11px] leading-relaxed text-coral">
                    Short Google Maps links can&apos;t be embedded. Open the link, then copy the full
                    map URL from the address bar — or just type the address.
                  </p>
                ) : (
                  <p className="mt-2 px-1 text-[11px] leading-relaxed text-ink-soft">
                    Type an address or place name, or paste a full Google Maps URL.
                  </p>
                )}
              </div>
            )}

            {view === "link" && (
              <div className="flex items-center gap-3">
                <input
                  ref={thumbInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={(e) => { onPickThumbnail(e.target.files?.[0]); e.target.value = ""; }}
                />
                {thumbnail ? (
                  <div className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={thumbnail} alt="" className="size-14 rounded-xl object-cover shadow-card" />
                    <button
                      type="button"
                      onClick={() => setThumbnail(null)}
                      aria-label="Remove thumbnail"
                      className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-ink text-cream shadow"
                    >
                      <XIcon />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => thumbInputRef.current?.click()}
                    className="grid size-14 place-items-center rounded-xl border border-dashed border-ink/20 text-ink-soft transition-colors hover:border-ink/40 hover:text-ink"
                    aria-label="Add thumbnail"
                  >
                    {uploadingCount > 0 || fetchingPreview ? <Spinner /> : <PlusIcon />}
                  </button>
                )}
                <div>
                  <p className="text-xs font-semibold text-ink">Thumbnail</p>
                  <p className="text-[11px] text-ink-soft">
                    {fetchingPreview ? "Finding a preview…" : "Optional · shown next to your link"}
                  </p>
                </div>
              </div>
            )}

            {view === "gallery" && (
              <div>
                <input
                  ref={galleryInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  className="hidden"
                  onChange={(e) => { onPickGallery(e.target.files); e.target.value = ""; }}
                />
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {images.map((img) => (
                    <div key={img} className="relative aspect-square">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img} alt="" className="size-full rounded-xl object-cover" />
                      <button
                        type="button"
                        onClick={() => setImages((prev) => prev.filter((i) => i !== img))}
                        aria-label="Remove photo"
                        className="absolute right-1 top-1 grid size-5 place-items-center rounded-full bg-ink/80 text-cream"
                      >
                        <XIcon />
                      </button>
                    </div>
                  ))}
                  {Array.from({ length: uploadingCount }).map((_, i) => (
                    <div key={`up-${i}`} className="grid aspect-square place-items-center rounded-xl bg-ink/5 text-ink-soft">
                      <Spinner />
                    </div>
                  ))}
                  {images.length + uploadingCount < MAX_GALLERY && (
                    <button
                      type="button"
                      onClick={() => galleryInputRef.current?.click()}
                      className="grid aspect-square place-items-center rounded-xl border border-dashed border-ink/20 text-ink-soft transition-colors hover:border-ink/40 hover:text-ink"
                      aria-label="Add photos"
                    >
                      <PlusIcon />
                    </button>
                  )}
                </div>
                <p className="mt-2 text-[11px] text-ink-soft">
                  Up to {MAX_GALLERY} photos · JPEG, PNG or WebP · 5 MB max each
                </p>
              </div>
            )}

            {error && (
              <p role="alert" className="text-xs font-semibold text-coral">{error}</p>
            )}

            <button
              type="submit"
              disabled={!canSave || saving}
              className="h-12 w-full rounded-full bg-primary text-sm font-semibold text-white transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {saving ? "Saving…" : isEdit ? "Save changes" : FORM_TITLES[type]}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function Spinner() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className="animate-spin" aria-hidden>
      <path d="M12 3a9 9 0 1 0 9 9" />
    </svg>
  );
}
