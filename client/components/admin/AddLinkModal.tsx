"use client";

import { useEffect, useState } from "react";
import { api, ApiError, type LinkItem } from "@/lib/api";
import { LINK_TYPES, type LinkType } from "./linkTypes";

type Props = {
  open: boolean;
  onClose: () => void;
  editLink?: LinkItem | null;
  onSaved: (link: LinkItem) => void;
};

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

export default function AddLinkModal({ open, onClose, editLink, onSaved }: Props) {
  const isEdit = Boolean(editLink);
  const [view, setView] = useState<"browse" | "form">("browse");
  const [paste, setPaste] = useState("");
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [placeholder, setPlaceholder] = useState("https://your-site.com");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setError(null);
    setPaste("");
    if (editLink) {
      setView("form");
      setTitle(editLink.title);
      setUrl(editLink.url);
    } else {
      setView("browse");
      setTitle("");
      setUrl("");
    }
  }, [open, editLink]);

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

  function pickType(type: LinkType) {
    setTitle(type.label === "Website" ? "" : type.label);
    setUrl(type.urlPrefix ?? "");
    setPlaceholder(type.placeholder);
    setError(null);
    setView("form");
  }

  function onPasteSubmit(e: React.FormEvent) {
    e.preventDefault();
    const v = paste.trim();
    if (!v) return;
    setUrl(v);
    setTitle(titleFromUrl(v));
    setPlaceholder("https://your-site.com");
    setError(null);
    setView("form");
  }

  async function onSave(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !url.trim()) return;
    setError(null);
    setSaving(true);
    try {
      const saved = isEdit && editLink
        ? await api.links.update(editLink.id, { title: title.trim(), url: url.trim() })
        : await api.links.create({ title: title.trim(), url: url.trim() });
      onSaved(saved);
      onClose();
    } catch (err) {
      setError(err instanceof ApiError ? err.body.message || "Could not save link" : "Network error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink/40 p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={isEdit ? "Edit link" : "Add link"}
    >
      <div
        className="my-auto w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-ink/8 px-6 py-5">
          <div className="flex items-center gap-2">
            {view === "form" && !isEdit && (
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
            <h2 className="font-display text-lg font-bold text-ink">
              {isEdit ? "Edit link" : view === "form" ? "Add link" : "Add"}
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
              Quick add
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {LINK_TYPES.map((type) => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => pickType(type)}
                  className="group flex items-center gap-3 rounded-2xl border border-ink/8 p-3 text-left transition-all hover:-translate-y-0.5 hover:border-ink/20 hover:shadow-card"
                >
                  <span className={`grid size-10 shrink-0 place-items-center rounded-full ${type.iconBg} ${type.iconColor}`}>
                    {type.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold text-ink">{type.label}</span>
                    <span className="block truncate text-xs text-ink-soft">{type.desc}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <form onSubmit={onSave} className="flex flex-col gap-4 p-6">
            <div className="rounded-2xl bg-ink/5 px-4 py-3">
              <label htmlFor="link-title" className="block text-[11px] font-semibold text-ink-soft">Title</label>
              <input
                id="link-title"
                type="text"
                autoFocus
                maxLength={120}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="My website"
                className="w-full bg-transparent text-sm font-semibold text-ink outline-none"
              />
            </div>
            <div className="rounded-2xl bg-ink/5 px-4 py-3">
              <label htmlFor="link-url" className="block text-[11px] font-semibold text-ink-soft">URL</label>
              <input
                id="link-url"
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder={placeholder}
                className="w-full bg-transparent text-sm font-medium text-ink outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs font-semibold text-coral">{error}</p>
            )}

            <button
              type="submit"
              disabled={!title.trim() || !url.trim() || saving}
              className="h-12 w-full rounded-full bg-primary text-sm font-semibold text-white transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {saving ? "Saving…" : isEdit ? "Save changes" : "Add link"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
