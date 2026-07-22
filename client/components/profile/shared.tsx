"use client";

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { PublicProfile } from "@/lib/api";
import { NETWORKS } from "@/components/admin/socialNetworks";

export type SocialEntry = {
  id: string;
  label: string;
  href: string;
  icon: ReactNode;
};

export function profileBits(profile: PublicProfile) {
  const name = profile.displayName || `@${profile.username}`;
  const initial = (profile.displayName || profile.username).charAt(0).toUpperCase();
  const socials: SocialEntry[] = NETWORKS.flatMap((n) => {
    const value = profile.socials?.[n.id];
    return value ? [{ id: n.id, label: n.label, href: n.render(value), icon: n.icon }] : [];
  });
  return { name, initial, socials };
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
  className = "",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={`mt-auto inline-flex items-center gap-1.5 pt-14 text-xs font-bold tracking-wide opacity-70 transition-opacity hover:opacity-100 ${
        tone === "dark" ? "text-white" : "text-ink"
      } ${className}`}
    >
      <span
        aria-hidden
        className={`grid size-4 place-items-center rounded-full text-[9px] ${
          tone === "dark" ? "bg-white text-ink" : "bg-ink text-cream"
        }`}
      >
        ✦
      </span>
      find-me
    </Link>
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
