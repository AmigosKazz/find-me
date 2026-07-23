"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** Grid placement for each visible tile, indexed by [visibleCount][tileIndex]. */
const LAYOUTS: Record<number, { wrap: string; tiles: string[] }> = {
  1: { wrap: "h-52", tiles: ["col-span-1 row-span-1"] },
  2: { wrap: "grid grid-cols-2 grid-rows-1 gap-2 h-44", tiles: ["", ""] },
  3: {
    wrap: "grid grid-cols-3 grid-rows-2 gap-2 h-56",
    tiles: ["col-span-2 row-span-2", "col-span-1 row-span-1", "col-span-1 row-span-1"],
  },
  4: {
    wrap: "grid grid-cols-3 grid-rows-2 gap-2 h-56",
    tiles: [
      "col-span-2 row-span-1",
      "col-span-1 row-span-2",
      "col-span-1 row-span-1",
      "col-span-1 row-span-1",
    ],
  },
};

const MAX_VISIBLE = 4;

export default function GalleryCollage({
  images,
  title,
  accent,
}: {
  images: string[];
  title: string;
  accent?: string;
}) {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const visibleCount = Math.min(images.length, MAX_VISIBLE);
  const layout = LAYOUTS[visibleCount] ?? LAYOUTS[1];
  const hasMore = images.length > visibleCount;
  const remaining = images.length - visibleCount;

  const open = useCallback((index: number, el: HTMLElement) => {
    triggerRef.current = el;
    setLightbox(index);
  }, []);

  const close = useCallback(() => {
    setLightbox(null);
    triggerRef.current?.focus();
  }, []);

  const step = useCallback(
    (delta: number) =>
      setLightbox((cur) => (cur === null ? cur : (cur + delta + images.length) % images.length)),
    [images.length],
  );

  const isOpen = lightbox !== null;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, close, step]);

  return (
    <>
      <div className={layout.wrap}>
        {images.slice(0, visibleCount).map((src, i) => {
          const showOverlay = hasMore && i === visibleCount - 1;
          return (
            <button
              key={i}
              type="button"
              onClick={(e) => open(i, e.currentTarget)}
              aria-label={showOverlay ? `View all ${images.length} photos` : `View photo ${i + 1}`}
              className={`group relative size-full overflow-hidden rounded-xl ${layout.tiles[i]}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt=""
                loading="lazy"
                className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              {showOverlay && (
                <span className="absolute inset-0 grid place-items-center bg-black/45 text-lg font-bold text-white backdrop-blur-[1px]">
                  +{remaining}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {hasMore && (
        <button
          type="button"
          onClick={(e) => open(visibleCount - 1, e.currentTarget)}
          className="mt-2 px-1 text-xs font-semibold underline decoration-2 underline-offset-2 opacity-80 transition-opacity hover:opacity-100"
          style={{ color: accent }}
        >
          See more
        </button>
      )}

      {lightbox !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} — photo ${lightbox + 1} of ${images.length}`}
          onClick={close}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-black/90 p-4"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            autoFocus
            className="absolute right-4 top-4 grid size-10 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>

          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); step(-1); }}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
          )}

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images[lightbox]}
            alt={`${title} photo ${lightbox + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[82vh] max-w-full rounded-xl object-contain shadow-pop"
          />

          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); step(1); }}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          )}

          <p className="mt-3 text-xs font-semibold text-white/70">
            {lightbox + 1} / {images.length}
          </p>
        </div>
      )}
    </>
  );
}
