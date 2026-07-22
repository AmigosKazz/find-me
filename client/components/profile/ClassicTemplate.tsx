"use client";

import type { PublicProfile } from "@/lib/api";
import { buttonStyle, resolveTheme } from "@/lib/theme";
import { Avatar, Ext, FindMeBadge, profileBits, SocialRow } from "./shared";

export default function ClassicTemplate({ profile }: { profile: PublicProfile }) {
  const t = resolveTheme(profile.theme);
  const { name, initial, socials } = profileBits(profile);

  return (
    <main
      className="min-h-dvh w-full"
      style={{ background: t.background, fontFamily: t.fontFamily }}
    >
      <div className="mx-auto flex min-h-dvh w-full max-w-[560px] flex-col items-center px-6 pb-16 pt-16 sm:pt-24">
        <div className="animate-[fadeUp_0.5s_ease-out] flex w-full flex-col items-center">
          <Avatar
            profile={profile}
            name={name}
            initial={initial}
            className="size-24 rounded-full text-3xl shadow-lg ring-2 ring-white/25"
            style={{
              background: t.dark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.06)",
              color: t.textColor,
            }}
          />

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

          <SocialRow
            socials={socials}
            className="mt-5 justify-center"
            itemClass="size-10 rounded-full"
            itemStyle={{
              background: t.dark ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.06)",
              color: t.textColor,
            }}
          />
        </div>

        <div className="mt-9 flex w-full flex-col gap-3.5">
          {profile.links.map((link, i) => (
            <Ext
              key={`${link.url}-${i}`}
              href={link.url}
              className="animate-[fadeUp_0.5s_ease-out_both] flex min-h-[56px] items-center justify-center px-5 py-4 text-center text-[15px] font-semibold shadow-sm transition-transform duration-200 hover:scale-[1.02]"
              style={{ ...buttonStyle(t), animationDelay: `${0.06 * (i + 1)}s` }}
            >
              {link.title}
            </Ext>
          ))}

          {profile.links.length === 0 && (
            <p className="text-center text-sm" style={{ color: t.subTextColor }}>
              No links yet.
            </p>
          )}
        </div>

        <FindMeBadge tone={t.dark ? "dark" : "light"} />
      </div>
    </main>
  );
}
