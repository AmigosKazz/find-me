"use client";

import { Fragment, type ReactNode } from "react";
import type { PublicLink } from "@/lib/api";
import GalleryCollage from "./GalleryCollage";

/** Renders one link/booking button with the template's own styling. */
export type RenderLinkButton = (link: PublicLink, i: number, children: ReactNode) => ReactNode;

function CalendarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
      <path d="m9 16 2 2 4-4" />
    </svg>
  );
}

export default function ContentBlocks({
  links,
  dark = false,
  textColor,
  subColor,
  renderLink,
}: {
  links: PublicLink[];
  dark?: boolean;
  textColor?: string;
  subColor?: string;
  renderLink: RenderLinkButton;
}) {
  const surface = dark ? "bg-white/[0.08]" : "bg-black/[0.04]";

  return (
    <>
      {links.map((link, i) => {
        switch (link.type) {
          case "gallery": {
            const images = link.data?.images ?? [];
            if (images.length === 0) return null;
            return (
              <div key={i} className={`rounded-2xl p-3 ${surface}`}>
                <p className="mb-2.5 px-1 text-sm font-semibold" style={{ color: textColor }}>
                  {link.title}
                </p>
                <GalleryCollage images={images} title={link.title} accent={textColor} />
              </div>
            );
          }
          case "map": {
            const address = link.data?.address;
            if (!address) return null;
            return (
              <div key={i} className={`overflow-hidden rounded-2xl p-3 ${surface}`}>
                <p className="mb-2.5 px-1 text-sm font-semibold" style={{ color: textColor }}>
                  {link.title}
                </p>
                <iframe
                  src={`https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`}
                  title={link.title}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-44 w-full rounded-xl border-0"
                />
                <p className="mt-2 px-1 text-xs" style={{ color: subColor }}>
                  {address}
                </p>
              </div>
            );
          }
          case "booking":
            return (
              <Fragment key={i}>
                {renderLink(
                  link,
                  i,
                  <span className="inline-flex items-center justify-center gap-2">
                    <CalendarIcon />
                    {link.title}
                  </span>,
                )}
              </Fragment>
            );
          default: {
            const thumb = link.data?.thumbnail;
            return (
              <Fragment key={i}>
                {renderLink(
                  link,
                  i,
                  thumb ? (
                    <span className="flex w-full items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={thumb} alt="" className="size-9 shrink-0 rounded-lg object-cover" />
                      <span className="min-w-0 flex-1 truncate text-center">{link.title}</span>
                      <span className="size-9 shrink-0" aria-hidden />
                    </span>
                  ) : (
                    link.title
                  ),
                )}
              </Fragment>
            );
          }
        }
      })}
    </>
  );
}
