"use client";

import { useEffect, useRef, useState } from "react";
import { api, ApiError, type BlockType, type LinkItem } from "@/lib/api";
import { LINK_TYPES, type LinkType } from "./linkTypes";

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

function GalleryIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-3.5-3.5a2 2 0 0 0-2.8 0L6 20" />
    </svg>
  );
}
function CalendarIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
      <path d="m9 16 2 2 4-4" />
    </svg>
  );
}
function MapPinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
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

const BLOCK_CARDS: { type: BlockType; label: string; desc: string; iconBg: string; icon: React.ReactNode }[] = [
  { type: "gallery", label: "Gallery", desc: "A swipeable photo collection", iconBg: "bg-coral", icon: <GalleryIcon /> },
  { type: "booking", label: "Booking", desc: "Let people book a time with you", iconBg: "bg-primary", icon: <CalendarIcon /> },
  { type: "map", label: "Map", desc: "Pin a place with Google Maps", iconBg: "bg-mint", icon: <MapPinIcon /> },
];

const FORM_TITLES: Record<BlockType, string> = {
  link: "Add link",
  gallery: "Add gallery",
  booking: "Add booking",
  map: "Add map",
};

export default function AddContentModal({ open, onClose, editLink, onSaved }: Props) {
  const isEdit = Boolean(editLink);
  const [view, setView] = useState<"browse" | BlockType>("browse");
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

  function pickLinkType(type: LinkType) {
    setTitle(type.label === "Website" ? "" : type.label);
    setUrl(type.urlPrefix ?? "");
    setPlaceholder(type.placeholder);
    setError(null);
    setView("link");
  }

  function pickBlock(type: BlockType) {
    setError(null);
    if (type === "gallery") setTitle("My gallery");
    if (type === "booking") { setTitle("Book a time with me"); setPlaceholder("https://calendly.com/yourname/30min"); }
    if (type === "map") setTitle("Find me here");
    setView(type);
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink/40 p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={headerTitle}
    >
      <div
        className="my-auto w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-pop"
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
          <div className="p-6">
            <form onSubmit={onPasteSubmit}>
              <div className="flex items-center gap-3 rounded-full border border-ink/10 bg-ink/[0.03] px-5 py-3.5 transition-colors focus-within:border-ink focus-within:bg-white">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-ink-soft" aria-hidden>
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" strokeLinecap="round" />
                </svg>
                <input
                  type="text"
                  autoFocus
                  value={paste}
                  onChange={(e) => setPaste(e.target.value)}
                  placeholder="Paste a link"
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

            <p className="mb-3 mt-6 px-1 text-[11px] font-bold uppercase tracking-wider text-ink-soft/60">
              Content blocks
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {BLOCK_CARDS.map((block) => (
                <button
                  key={block.type}
                  type="button"
                  onClick={() => pickBlock(block.type)}
                  className="group flex items-center gap-3 rounded-2xl border border-ink/8 p-3 text-left transition-all hover:-translate-y-0.5 hover:border-ink/20 hover:shadow-card sm:flex-col sm:items-start"
                >
                  <span className={`grid size-10 shrink-0 place-items-center rounded-full text-white ${block.iconBg}`}>
                    {block.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold text-ink">{block.label}</span>
                    <span className="block text-xs text-ink-soft">{block.desc}</span>
                  </span>
                </button>
              ))}
            </div>

            <p className="mb-3 mt-6 px-1 text-[11px] font-bold uppercase tracking-wider text-ink-soft/60">
              Quick add
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {LINK_TYPES.map((linkType) => (
                <button
                  key={linkType.id}
                  type="button"
                  onClick={() => pickLinkType(linkType)}
                  className="group flex items-center gap-3 rounded-2xl border border-ink/8 p-3 text-left transition-all hover:-translate-y-0.5 hover:border-ink/20 hover:shadow-card"
                >
                  <span className={`grid size-10 shrink-0 place-items-center rounded-full ${linkType.iconBg} ${linkType.iconColor}`}>
                    {linkType.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold text-ink">{linkType.label}</span>
                    <span className="block truncate text-xs text-ink-soft">{linkType.desc}</span>
                  </span>
                </button>
              ))}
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
