"use client";

import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import type { PublicProfile } from "@/lib/api";
import { shade } from "@/lib/theme";
import { NETWORKS } from "@/components/admin/socialNetworks";
import LogoMark from "@/components/ui/LogoMark";

/** Framed-card classes shared by every template: full-bleed on mobile so the
 *  preview/phone match, then a rounded-top bordered card once the container is
 *  wide (@2xl desktop). Bottom stays flush to the edge (no radius, no border). */
export const FRAME =
  "relative mx-auto flex min-h-dvh w-full flex-col overflow-hidden @2xl:mt-6 @2xl:min-h-[calc(100dvh-1.5rem)] @2xl:rounded-t-[2.4rem] @2xl:border @2xl:border-b-0 @2xl:shadow-2xl";

/** Colors for a flat-background template's framed card: the card keeps the
 *  template's base color while `main` around it uses a calmer shade so the
 *  border/shadow read on desktop (mirrors ClassicTemplate's wallpaper backdrop). */
export function frameColors(baseHex: string, dark: boolean) {
  return {
    backdrop: dark ? shade(baseHex, 0.14) : shade(baseHex, -0.12),
    card: baseHex,
    borderColor: dark ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.10)",
  };
}

export type SocialEntry = {
  id: string;
  label: string;
  href: string;
  icon: ReactNode;
};

export function profileBits(profile: PublicProfile) {
  const handle = `@${profile.username}`;
  const name = profile.displayName || handle;
  const initial = (profile.displayName || profile.username).charAt(0).toUpperCase();
  const socials: SocialEntry[] = NETWORKS.flatMap((n) => {
    const value = profile.socials?.[n.id];
    return value ? [{ id: n.id, label: n.label, href: n.render(value), icon: n.icon }] : [];
  });
  return { name, handle, initial, socials };
}

/** Socials matching `ids` first (in that order), then the rest. */
export function orderSocials(socials: SocialEntry[], ids: string[]): SocialEntry[] {
  const featured = ids.flatMap((id) => socials.filter((s) => s.id === id));
  return [...featured, ...socials.filter((s) => !ids.includes(s.id))];
}

export function Avatar({
  profile,
  name,
  initial,
  className = "size-24 text-3xl",
  style,
}: {
  profile: PublicProfile;
  name: string;
  initial: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={`grid shrink-0 place-items-center overflow-hidden font-bold ${className}`}
      style={style}
    >
      {profile.avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={profile.avatarUrl} alt={name} className="size-full object-cover" />
      ) : (
        initial
      )}
    </div>
  );
}

export function SocialRow({
  socials,
  className = "",
  itemClass,
  itemStyle,
}: {
  socials: SocialEntry[];
  className?: string;
  itemClass: string;
  itemStyle?: CSSProperties;
}) {
  if (socials.length === 0) return null;
  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {socials.map((s) => (
        <a
          key={s.id}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          className={`grid place-items-center transition-transform duration-200 hover:-translate-y-0.5 [&>svg]:size-[18px] ${itemClass}`}
          style={itemStyle}
        >
          {s.icon}
        </a>
      ))}
    </div>
  );
}

export function FindMeBadge({
  tone = "light",
  color,
  className = "",
}: {
  tone?: "light" | "dark";
  /** Overrides the tone-based color (footer color from the theme). */
  color?: string | null;
  className?: string;
}) {
  return (
    <Link
      href="/"
      style={color ? { color } : undefined}
      className={`mt-auto inline-flex items-center gap-1.5 pt-14 text-xs font-semibold tracking-wide opacity-80 transition-opacity hover:opacity-100 ${
        color ? "" : tone === "dark" ? "text-white" : "text-ink"
      } ${className}`}
    >
      <LogoMark className="size-[1.1em]" />
      <span>
        Powered by <span className="font-logo text-sm font-bold">Find-me</span>
      </span>
    </Link>
  );
}

/** Share the current page via the native share sheet, falling back to copy. */
export function ShareButton({
  username,
  tone = "light",
  className = "",
}: {
  username: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url =
      typeof window !== "undefined" ? window.location.href : `https://find-me/${username}`;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: `@${username} · find-me`, url });
        return;
      } catch {
        /* user dismissed — fall through to copy */
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <button
      type="button"
      onClick={share}
      aria-label="Share this page"
      className={`grid size-10 place-items-center rounded-full backdrop-blur transition-transform duration-200 hover:scale-105 active:scale-95 [&>svg]:size-[18px] ${
        tone === "dark"
          ? "bg-white/15 text-white ring-1 ring-white/20"
          : "bg-black/[0.06] text-ink ring-1 ring-black/5"
      } ${className}`}
    >
      {copied ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m5 12 4.5 4.5L19 7" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 15V3m0 0 4 4m-4-4L8 7" />
          <path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7" />
        </svg>
      )}
    </button>
  );
}

/** External link with safe rel, used by all templates. */
export function Ext({
  href,
  className,
  style,
  children,
  label,
}: {
  href: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  label?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={className}
      style={style}
    >
      {children}
    </a>
  );
}
