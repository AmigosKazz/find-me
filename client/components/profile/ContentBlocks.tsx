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

/** Monochrome Spotify glyph — inherits the surrounding text color via currentColor. */
function SpotifyIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.66.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.42 1.56-.301.421-1.02.599-1.559.3z" />
    </svg>
  );
}

/** Monochrome YouTube glyph — inherits the surrounding text color via currentColor. */
function YouTubeIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

/** Filled location pin — inherits the surrounding text color via currentColor. */
function MapPinIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
    </svg>
  );
}

/** Matches a plain "lat,lng" address (e.g. "-21.4534614,47.0902928"). */
function parseLatLng(value: string): { lat: number; lng: number } | null {
  const m = value.trim().match(/^(-?\d{1,3}(?:\.\d+)?)\s*,\s*(-?\d{1,3}(?:\.\d+)?)$/);
  if (!m) return null;
  const lat = parseFloat(m[1]);
  const lng = parseFloat(m[2]);
  if (Math.abs(lat) > 90 || Math.abs(lng) > 180) return null;
  return { lat, lng };
}

/** Slippy-map tile index containing a given point, per the standard OSM tile scheme. */
function tileForPoint(lat: number, lng: number, zoom: number): { x: number; y: number } {
  const latRad = (lat * Math.PI) / 180;
  const n = 2 ** zoom;
  const x = Math.floor(((lng + 180) / 360) * n);
  const y = Math.floor(((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n);
  return { x: Math.min(Math.max(x, 0), n - 1), y: Math.min(Math.max(y, 0), n - 1) };
}

/** Map-tile thumbnail shown next to a place link: a real OpenStreetMap tile when the
 *  address is plain coordinates, otherwise a stylized placeholder (no geocoding available). */
function MapThumbnail({ className = "", address }: { className?: string; address: string }) {
  const coords = parseLatLng(address);
  if (coords) {
    const zoom = 15;
    const { x, y } = tileForPoint(coords.lat, coords.lng, zoom);
    const src = `https://tile.openstreetmap.org/${zoom}/${x}/${y}.png`;
    return (
      <span className={`relative grid shrink-0 place-items-center overflow-hidden rounded-lg bg-[#e7e4dc] ${className}`} aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" className="absolute inset-0 size-full object-cover" />
        <svg viewBox="0 0 24 24" width="42%" height="42%" fill="#e0483d" className="relative drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
          <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
        </svg>
      </span>
    );
  }
  return (
    <span className={`relative grid shrink-0 place-items-center overflow-hidden rounded-lg bg-[#bfe0d6] ${className}`} aria-hidden>
      <span className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-black/10" />
      <svg viewBox="0 0 24 24" width="40%" height="40%" fill="#e0483d" className="relative drop-shadow-sm">
        <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
      </svg>
    </span>
  );
}

/** Platform glyph shown before a link's subtitle, or null for unrecognized URLs. */
function platformIcon(url: string | null): ReactNode {
  if (!url) return null;
  const u = url.toLowerCase();
  if (u.includes("spotify.com")) return <SpotifyIcon className="size-3.5 shrink-0" />;
  if (u.includes("youtube.com") || u.includes("youtu.be")) return <YouTubeIcon className="size-3.5 shrink-0" />;
  if (u.includes("maps.app.goo.gl") || u.includes("goo.gl/maps") || (u.includes("google.") && u.includes("/maps")))
    return <MapPinIcon className="size-3.5 shrink-0" />;
  return null;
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
              <Fragment key={i}>
                {renderLink(
                  link,
                  i,
                  <span className="flex w-full items-center gap-3">
                    <MapThumbnail className="size-9" address={address} />
                    <span className="flex min-w-0 flex-1 flex-col items-center justify-center leading-tight">
                      <span className="w-full truncate text-center">{link.title}</span>
                      <span className="mt-0.5 flex w-full items-center justify-center gap-1.5 text-xs font-normal opacity-75">
                        <MapPinIcon className="size-3.5 shrink-0" />
                        <span className="truncate">{address}</span>
                      </span>
                    </span>
                    <span className="size-9 shrink-0" aria-hidden />
                  </span>,
                )}
              </Fragment>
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
            const subtitle = link.data?.subtitle;
            const icon = platformIcon(link.url);
            const rich = Boolean(thumb || subtitle);
            return (
              <Fragment key={i}>
                {renderLink(
                  link,
                  i,
                  rich ? (
                    <span className="flex w-full items-center gap-3">
                      {thumb && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={thumb} alt="" className="size-9 shrink-0 rounded-lg object-cover" />
                      )}
                      <span className="flex min-w-0 flex-1 flex-col items-center justify-center leading-tight">
                        <span className="w-full truncate text-center">{link.title}</span>
                        {subtitle && (
                          <span className="mt-0.5 flex w-full items-center justify-center gap-1.5 text-xs font-normal opacity-75">
                            {icon}
                            <span className="truncate">{subtitle}</span>
                          </span>
                        )}
                      </span>
                      {thumb && <span className="size-9 shrink-0" aria-hidden />}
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
