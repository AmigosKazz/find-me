"use client";

import type { PublicProfile } from "@/lib/api";
import { buttonStyle, pageBackgroundStyle, resolveTheme } from "@/lib/theme";
import ContentBlocks from "./ContentBlocks";
import FontLoader from "./FontLoader";
import { Avatar, Ext, FindMeBadge, profileBits, ShareButton, SocialRow } from "./shared";

export default function ClassicTemplate({ profile }: { profile: PublicProfile }) {
  const t = resolveTheme(profile.theme);
  const { name, initial, socials } = profileBits(profile);

  return (
    <main
      className="@container min-h-dvh w-full"
      style={{ background: t.dark ? "#0c0c10" : "#e7e5e0" }}
    >
      <FontLoader ids={[t.pageFontId, t.titleFontId]} />
      {/* Framed card once the container is wide (desktop); full-bleed otherwise
          — so the admin preview and mobile both render edge-to-edge. */}
      <div
        className="relative mx-auto flex min-h-dvh w-full max-w-[620px] flex-col overflow-hidden @2xl:mt-6 @2xl:min-h-[calc(100dvh-1.5rem)] @2xl:rounded-t-[2.4rem] @2xl:border @2xl:border-b-0 @2xl:shadow-2xl"
        style={{
          ...pageBackgroundStyle(t),
          fontFamily: t.pageFontFamily,
          borderColor: t.dark ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.06)",
        }}
      >
        {t.background.overlay && (
          <div aria-hidden className="pointer-events-none absolute inset-0" style={t.background.overlay} />
        )}

        <ShareButton
          username={profile.username}
          tone={t.dark ? "dark" : "light"}
          className="absolute right-4 top-4 z-10"
        />

        <div className="relative flex flex-1 flex-col items-center px-6 pb-16 pt-16 sm:pt-20">
          <div className="flex w-full animate-[fadeUp_0.5s_ease-out] flex-col items-center">
            <Avatar
              profile={profile}
              name={name}
              initial={initial}
              className="size-24 rounded-full text-3xl shadow-lg ring-2 ring-white/25"
              style={{
                background: t.dark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.06)",
                color: t.pageTextColor,
              }}
            />

            <h1
              className="mt-5 text-center text-2xl font-bold tracking-tight"
              style={{ color: t.titleColor, fontFamily: t.titleFontFamily }}
            >
              {name}
            </h1>
            {profile.bio && (
              <p
                className="mt-2.5 max-w-sm text-center text-sm leading-relaxed"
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
                color: t.pageTextColor,
              }}
            />
          </div>

          <div className="mt-9 flex w-full flex-col gap-3.5">
            <ContentBlocks
              links={profile.links}
              dark={t.dark}
              textColor={t.pageTextColor}
              subColor={t.subTextColor}
              renderLink={(link, i, children) => (
                <Ext
                  href={link.url ?? "#"}
                  className="flex min-h-[56px] animate-[fadeUp_0.5s_ease-out_both] items-center justify-center px-5 py-4 text-center text-[15px] font-semibold transition-transform duration-200 hover:scale-[1.02]"
                  style={{ ...buttonStyle(t), animationDelay: `${0.06 * (i + 1)}s` }}
                >
                  {children}
                </Ext>
              )}
            />

            {profile.links.length === 0 && (
              <p className="text-center text-sm" style={{ color: t.subTextColor }}>
                No links yet.
              </p>
            )}
          </div>

          {!t.hideBadge && <FindMeBadge tone={t.dark ? "dark" : "light"} />}
        </div>
      </div>
    </main>
  );
}
