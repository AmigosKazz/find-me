"use client";

import type { UserInfo } from "@/lib/api";
import { NETWORKS } from "@/components/admin/socialNetworks";
import FontLoader from "@/components/profile/FontLoader";
import {
  buttonStyle,
  pageBackgroundStyle,
  resolveTheme,
  type ThemeConfig,
} from "@/lib/theme";

const SAMPLE_LINKS = ["My latest work", "Get in touch", "Subscribe"];

export default function PhonePreview({
  user,
  theme,
}: {
  user: UserInfo;
  theme: ThemeConfig;
}) {
  const t = resolveTheme(theme);
  const name = user.displayName || `@${user.username}`;
  const initial = (user.displayName || user.username).charAt(0).toUpperCase();
  const socials = NETWORKS.filter((n) => user.socials?.[n.id]);

  return (
    <div className="mx-auto w-[290px]">
      <FontLoader ids={[t.pageFontId, t.titleFontId]} />
      <p className="mb-3 text-center text-[11px] font-bold uppercase tracking-wider text-ink-soft/60">
        Live preview
      </p>
      <div className="overflow-hidden rounded-[2.4rem] border-[7px] border-ink/90 shadow-pop">
        {/* notch */}
        <div className="relative bg-ink/90">
          <div className="absolute left-1/2 top-1.5 h-1 w-14 -translate-x-1/2 rounded-full bg-white/30" />
        </div>
        <div
          className="relative flex h-[540px] flex-col items-center overflow-y-auto px-6 pb-8 pt-9"
          style={{ ...pageBackgroundStyle(t), fontFamily: t.pageFontFamily }}
        >
          {t.background.overlay && (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={t.background.overlay}
            />
          )}

          <div className="relative flex w-full flex-col items-center">
            <div
              className="grid size-20 place-items-center overflow-hidden rounded-full text-2xl font-bold ring-2 ring-white/25"
              style={{
                background: t.dark ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.06)",
                color: t.pageTextColor,
              }}
            >
              {user.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={user.avatarUrl} alt="" className="size-full object-cover" />
              ) : (
                initial
              )}
            </div>

            <p
              className="mt-3.5 text-center text-lg font-bold"
              style={{ color: t.titleColor, fontFamily: t.titleFontFamily }}
            >
              {name}
            </p>
            {user.bio && (
              <p className="mt-1.5 text-center text-xs leading-relaxed" style={{ color: t.subTextColor }}>
                {user.bio}
              </p>
            )}

            {socials.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                {socials.map((n) => (
                  <span
                    key={n.id}
                    className="grid size-8 place-items-center rounded-full [&>svg]:size-4"
                    style={{
                      background: t.dark ? "rgba(255,255,255,0.16)" : "rgba(0,0,0,0.06)",
                      color: t.pageTextColor,
                    }}
                  >
                    {n.icon}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-6 flex w-full flex-col gap-3">
              {SAMPLE_LINKS.map((label) => (
                <div
                  key={label}
                  className="flex min-h-[46px] items-center justify-center px-4 text-center text-sm font-semibold"
                  style={buttonStyle(t)}
                >
                  {label}
                </div>
              ))}
            </div>

            {!t.hideBadge && (
              <p className="mt-8 text-[11px] font-bold tracking-wide" style={{ color: t.subTextColor }}>
                find-me
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
