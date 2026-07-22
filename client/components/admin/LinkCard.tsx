"use client";

import { useState } from "react";
import { api, type LinkItem } from "@/lib/api";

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
        <p className="truncate text-sm font-bold text-ink">{link.title}</p>
        <a
          href={link.url}
          target="_blank"
          rel="noreferrer"
          className="block truncate text-xs text-ink-soft transition-colors hover:text-primary"
        >
          {link.url}
        </a>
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
