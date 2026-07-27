"use client";

import type { PublicProfile } from "@/lib/api";
import {
  backgroundFilter,
  buttonStyle,
  GRAIN_OVERLAY,
  HALFTONE_OVERLAY,
  pageBackgroundStyle,
  resolveTheme,
} from "@/lib/theme";
import ContentBlocks from "./ContentBlocks";
import FontLoader from "./FontLoader";
import ProfileTabs from "./ProfileTabs";
import { Avatar, Ext, FindMeBadge, FRAME, profileBits, ShareButton, SocialRow } from "./shared";

export default function ClassicTemplate({ profile }: { profile: PublicProfile }) {
  const t = resolveTheme(profile.theme);
  const { name, initial, socials } = profileBits(profile);
  const title = name.startsWith("@") ? name : `@${name}`;
  const bg = t.background;
  const mediaFilter = backgroundFilter(bg.effect);

  return (
    <main
      className="@container min-h-dvh w-full"
      style={{ background: t.backdrop }}
    >
      <FontLoader ids={[t.pageFontId, t.titleFontId]} />
      {/* Framed card once the container is wide (desktop): rounded top, flush to
          the bottom edge; full-bleed otherwise so the preview/mobile match. */}
      <div
        className={`${FRAME} max-w-[620px]`}
        style={{
          ...pageBackgroundStyle(t),
          fontFamily: t.pageFontFamily,
          borderColor: t.dark ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.10)",
        }}
      >
        {/* Image wallpaper layers — filtered independently of the content. */}
        {bg.image && (
          <div
            aria-hidden
            className="pointer-events-none absolute bg-cover bg-center"
            style={{
              backgroundImage: `url('${bg.image}')`,
              filter: mediaFilter,
              inset: bg.effect === "blur" ? "-12px" : 0,
            }}
          />
        )}
        {bg.image && bg.effect === "halftone" && (
          <div aria-hidden className="pointer-events-none absolute inset-0" style={HALFTONE_OVERLAY} />
        )}
        {bg.image && bg.tint && (
          <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: bg.tint }} />
        )}
        {bg.image && bg.grain && (
          <div aria-hidden className="pointer-events-none absolute inset-0" style={GRAIN_OVERLAY} />
        )}

        {bg.overlay && (
          <div aria-hidden className="pointer-events-none absolute inset-0" style={bg.overlay} />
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
              {title}
            </h1>
            {profile.bio && (
              <p
                className="mt-2.5 max-w-md text-center text-[15px] font-semibold leading-relaxed"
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

          <div className="mt-9 flex w-full flex-col">
            <ProfileTabs
              collections={profile.templateData?.collections ?? []}
              products={profile.templateData?.shopProducts ?? []}
              username={profile.username}
              avatarUrl={profile.avatarUrl}
              affiliate={profile.templateData?.affiliate}
              theme={{ dark: t.dark, textColor: t.pageTextColor, subColor: t.subTextColor }}
              linksSlot={
                <div className="flex w-full flex-col gap-3.5">
                  <ContentBlocks
                    links={profile.links}
                    dark={t.dark}
                    textColor={t.pageTextColor}
                    subColor={t.subTextColor}
                    renderLink={(link, i, children) => (
                      <Ext
                        href={link.url ?? "#"}
                        className="flex min-h-[56px] animate-[fadeUp_0.5s_ease-out_both] items-center justify-center px-5 py-2 text-center text-[15px] font-semibold transition-transform duration-200 hover:scale-[1.02]"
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
              }
            />
          </div>

          {!t.hideBadge && <FindMeBadge tone={t.dark ? "dark" : "light"} color={t.subTextColor} />}
        </div>
      </div>
    </main>
  );
}
