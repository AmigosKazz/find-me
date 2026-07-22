"use client";

import { useEffect, useState } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
};

const TABS = ["All", "Updates", "Opportunities", "Insights"] as const;
type Tab = (typeof TABS)[number];

export default function NotificationsPanel({ open, onClose }: Props) {
  const [tab, setTab] = useState<Tab>("All");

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

  return (
    <div
      className="fixed inset-0 z-50 flex items-stretch justify-center bg-ink/40 p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Notifications"
    >
      <div
        className="my-auto flex max-h-[calc(100vh-3rem)] w-full max-w-xl flex-col overflow-hidden rounded-3xl bg-white shadow-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 pt-6">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close notifications"
            className="grid size-9 place-items-center rounded-full bg-ink/5 text-ink transition-colors hover:bg-ink/10"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
          <h2 className="font-display text-lg font-bold text-ink">Notifications</h2>
          <button
            type="button"
            aria-label="More options"
            className="grid size-9 place-items-center rounded-full bg-ink/5 text-ink transition-colors hover:bg-ink/10"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <circle cx="5" cy="12" r="1.6" />
              <circle cx="12" cy="12" r="1.6" />
              <circle cx="19" cy="12" r="1.6" />
            </svg>
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto px-6 pt-5">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                tab === t
                  ? "bg-ink text-cream"
                  : "bg-ink/5 text-ink-soft hover:bg-ink/10 hover:text-ink"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-20 text-center">
          <span className="grid size-16 place-items-center rounded-full bg-ink/5 text-ink-soft">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
              <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
            </svg>
          </span>
          <div>
            <p className="font-display text-lg font-bold text-ink">No notifications yet</p>
            <p className="mx-auto mt-1 max-w-xs text-sm text-ink-soft">
              Messages, new features, and insights will appear here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
