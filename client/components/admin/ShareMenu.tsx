"use client";

import { useEffect, useRef, useState } from "react";
import LogoMark from "@/components/ui/LogoMark";
import QrModal from "./QrModal";
import { SHARE_PLATFORMS, type SharePlatform } from "./sharePlatforms";
import { brandLabel, copyText, openShareWindow, pageUrl } from "@/lib/share";

export default function ShareMenu({ username }: { username: string }) {
  const [open, setOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [hint, setHint] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const url = pageUrl(username);
  const label = brandLabel(username);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (!open) { setCopied(false); setHint(null); }
  }, [open]);

  async function onCopy() {
    const ok = await copyText(url);
    if (ok) {
      setCopied(true);
      setHint(null);
      window.setTimeout(() => setCopied(false), 2000);
    }
  }

  async function onPlatform(platform: SharePlatform) {
    const action = platform.action;
    if (action.kind === "qr") {
      setOpen(false);
      setQrOpen(true);
      return;
    }
    if (action.kind === "intent") {
      openShareWindow(action.build(url));
      return;
    }
    // copy-based (Instagram, Snapchat, Messenger have no reliable web share)
    const ok = await copyText(url);
    if (ok) setHint(action.hint);
  }

  return (
    <>
      <div ref={rootRef} className="relative">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-haspopup="menu"
          aria-expanded={open}
          className={`flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
            open ? "border-ink bg-ink/[0.03]" : "border-ink/10 text-ink hover:border-ink"
          }`}
        >
          <span className="max-w-[220px] truncate">{label}</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" />
            <path d="M16 6l-4-4-4 4" />
            <path d="M12 2v13" />
          </svg>
        </button>

        {open && (
          <div
            role="menu"
            className="absolute right-0 top-full z-40 mt-2 w-[336px] rounded-2xl border border-ink/10 bg-white p-5 shadow-pop"
          >
            <div className="flex items-center gap-2">
              <LogoMark className="size-4 text-ink" />
              <p className="text-sm font-bold tracking-tight text-ink">Share your page</p>
            </div>

            <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-ink/8 bg-ink/[0.02] py-2 pl-3.5 pr-2">
              <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-ink">{label}</span>
              <button
                type="button"
                onClick={onCopy}
                className={`shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  copied ? "bg-mint text-white" : "bg-ink text-cream hover:bg-ink/90"
                }`}
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <p className="mb-2.5 mt-6 px-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-soft/60">
              My platforms
            </p>
            <div className="grid grid-cols-4 gap-1.5">
              {SHARE_PLATFORMS.map((platform) => (
                <button
                  key={platform.id}
                  type="button"
                  onClick={() => onPlatform(platform)}
                  className="group flex flex-col items-center gap-2 rounded-2xl px-1 py-2.5 transition-colors hover:bg-ink/[0.04]"
                >
                  <span className={`grid size-12 place-items-center rounded-2xl ${platform.iconBg} ${platform.iconColor} transition-transform duration-200 group-hover:-translate-y-0.5`}>
                    {platform.icon}
                  </span>
                  <span className="w-full truncate text-center text-[10px] font-semibold text-ink-soft">
                    {platform.label}
                  </span>
                </button>
              ))}
            </div>

            {hint && (
              <p className="mt-4 rounded-xl bg-ink/[0.04] px-3 py-2.5 text-[11px] font-medium text-ink-soft">{hint}</p>
            )}
          </div>
        )}
      </div>

      <QrModal open={qrOpen} onClose={() => setQrOpen(false)} url={url} label={label} />
    </>
  );
}
