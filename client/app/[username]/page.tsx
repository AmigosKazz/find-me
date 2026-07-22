"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { api, ApiError, type PublicProfile } from "@/lib/api";
import { NETWORKS } from "@/components/admin/socialNetworks";
import { buttonStyle, resolveTheme } from "@/lib/theme";

type Status = "loading" | "ready" | "notfound";

export default function PublicProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = use(params);
  const [profile, setProfile] = useState<PublicProfile | null>(null);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    let alive = true;
    api.publicProfile(username)
      .then((p) => {
        if (!alive) return;
        setProfile(p);
        setStatus("ready");
      })
      .catch((err) => {
        if (!alive) return;
        setStatus(err instanceof ApiError && err.status === 404 ? "notfound" : "notfound");
      });
    return () => {
      alive = false;
    };
  }, [username]);

  if (status === "loading") {
    return (
      <main className="grid min-h-dvh place-items-center bg-cream">
        <div className="size-8 animate-spin rounded-full border-2 border-ink/15 border-t-ink" />
      </main>
    );
  }

  if (status === "notfound" || !profile) {
    return (
      <main className="grid min-h-dvh place-items-center bg-cream px-6 text-center">
        <div>
          <p className="font-display text-2xl font-bold text-ink">Page not found</p>
          <p className="mt-2 text-sm text-ink-soft">
            @{username} isn&apos;t on find-me yet.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-cream transition-transform hover:scale-[1.03]"
          >
            Claim your page
          </Link>
        </div>
      </main>
    );
  }

  const t = resolveTheme(profile.theme);
  const name = profile.displayName || `@${profile.username}`;
  const initial = (profile.displayName || profile.username).charAt(0).toUpperCase();
  const socialEntries = NETWORKS
    .map((n) => ({ n, value: profile.socials?.[n.id] }))
    .filter((e): e is { n: (typeof NETWORKS)[number]; value: string } => Boolean(e.value));

  return (
    <main
      className="min-h-dvh w-full"
      style={{ background: t.background, fontFamily: t.fontFamily }}
    >
      <div className="mx-auto flex min-h-dvh w-full max-w-[560px] flex-col items-center px-6 pb-16 pt-16 sm:pt-24">
        <div className="animate-[fadeUp_0.5s_ease-out] flex w-full flex-col items-center">
          {/* Avatar */}
          <div
            className="grid size-24 place-items-center overflow-hidden rounded-full text-3xl font-bold shadow-lg ring-2 ring-white/25"
            style={{ background: t.dark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.06)", color: t.textColor }}
          >
            {profile.avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.avatarUrl} alt={name} className="size-full object-cover" />
            ) : (
              initial
            )}
          </div>

          {/* Name + bio */}
          <h1 className="mt-5 text-center text-xl font-bold" style={{ color: t.textColor }}>
            {name}
          </h1>
          {profile.bio && (
            <p
              className="mt-2 max-w-sm text-center text-sm leading-relaxed"
              style={{ color: t.subTextColor }}
            >
              {profile.bio}
            </p>
          )}

          {/* Social icons */}
          {socialEntries.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              {socialEntries.map(({ n, value }) => (
                <a
                  key={n.id}
                  href={n.render(value)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={n.label}
                  className="grid size-10 place-items-center rounded-full transition-transform hover:-translate-y-0.5 [&>svg]:size-[18px]"
                  style={{
                    background: t.dark ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.06)",
                    color: t.textColor,
                  }}
                >
                  {n.icon}
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Links */}
        <div className="mt-9 flex w-full flex-col gap-3.5">
          {profile.links.map((link, i) => (
            <a
              key={`${link.url}-${i}`}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="animate-[fadeUp_0.5s_ease-out_both] flex min-h-[56px] items-center justify-center px-5 py-4 text-center text-[15px] font-semibold shadow-sm transition-transform duration-200 hover:scale-[1.02]"
              style={{ ...buttonStyle(t), animationDelay: `${0.06 * (i + 1)}s` }}
            >
              {link.title}
            </a>
          ))}

          {profile.links.length === 0 && (
            <p className="text-center text-sm" style={{ color: t.subTextColor }}>
              No links yet.
            </p>
          )}
        </div>

        {/* Footer */}
        <Link
          href="/"
          className="mt-auto pt-12 text-xs font-semibold tracking-wide transition-opacity hover:opacity-100"
          style={{ color: t.subTextColor, opacity: 0.8 }}
        >
          find-me
        </Link>
      </div>
    </main>
  );
}
