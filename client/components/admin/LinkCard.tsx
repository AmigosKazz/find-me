"use client";

import { useState, type ReactNode } from "react";
import { api, type BlockType, type LinkItem } from "@/lib/api";

const TYPE_BADGES: Record<Exclude<BlockType, "link">, { label: string; icon: ReactNode }> = {
  gallery: {
    label: "Gallery",
    icon: (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <circle cx="9" cy="9" r="2" />
        <path d="m21 15-3.5-3.5a2 2 0 0 0-2.8 0L6 20" />
      </svg>
    ),
  },
  booking: {
    label: "Booking",
    icon: (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
    ),
  },
  map: {
    label: "Map",
    icon: (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
};

type Props = {
  link: LinkItem;
  onEdit: (link: LinkItem) => void;
  onChanged: (link: LinkItem) => void;
  onDeleted: (id: string) => void;
};

export default function LinkCard({ link, onEdit, onChanged, onDeleted }: Props) {
  const [busy, setBusy] = useState(false);

  async function toggleActive() {
    setBusy(true);
    try {
      const updated = await api.links.update(link.id, { active: !link.active });
      onChanged(updated);
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!window.confirm(`Delete "${link.title}"?`)) return;
    setBusy(true);
    try {
      await api.links.remove(link.id);
      onDeleted(link.id);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={`flex items-center gap-3 rounded-2xl border border-ink/8 bg-white p-4 shadow-card transition-opacity ${link.active ? "" : "opacity-60"}`}>
      <span className="text-ink-soft/40" aria-hidden>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="9" cy="6" r="1.4" /><circle cx="15" cy="6" r="1.4" />
          <circle cx="9" cy="12" r="1.4" /><circle cx="15" cy="12" r="1.4" />
          <circle cx="9" cy="18" r="1.4" /><circle cx="15" cy="18" r="1.4" />
        </svg>
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <p className="truncate text-sm font-bold text-ink">{link.title}</p>
          {link.type !== "link" && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-ink/[0.06] px-2 py-0.5 text-[10px] font-bold text-ink-soft">
              {TYPE_BADGES[link.type].icon}
              {TYPE_BADGES[link.type].label}
            </span>
          )}
        </div>
        {link.url ? (
          <a
            href={link.url}
            target="_blank"
            rel="noreferrer"
            className="block truncate text-xs text-ink-soft transition-colors hover:text-primary"
          >
            {link.url}
          </a>
        ) : (
          <p className="truncate text-xs text-ink-soft">
            {link.type === "gallery"
              ? `${link.data?.images?.length ?? 0} photo${(link.data?.images?.length ?? 0) > 1 ? "s" : ""}`
              : link.data?.address ?? ""}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={() => onEdit(link)}
        aria-label="Edit link"
        className="grid size-8 place-items-center rounded-full text-ink-soft transition-colors hover:bg-ink/5 hover:text-ink"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      </button>

      <button
        type="button"
        onClick={remove}
        disabled={busy}
        aria-label="Delete link"
        className="grid size-8 place-items-center rounded-full text-ink-soft transition-colors hover:bg-coral/10 hover:text-coral disabled:opacity-40"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m2 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
        </svg>
      </button>

      <button
        type="button"
        onClick={toggleActive}
        disabled={busy}
        role="switch"
        aria-checked={link.active}
        aria-label={link.active ? "Deactivate link" : "Activate link"}
        className={`inline-flex h-6 w-11 shrink-0 items-center rounded-full px-0.5 transition-colors disabled:opacity-40 ${link.active ? "bg-mint" : "bg-ink/15"}`}
      >
        <span className={`size-5 rounded-full bg-white shadow transition-transform ${link.active ? "translate-x-5" : "translate-x-0"}`} />
      </button>
    </div>
  );
}
