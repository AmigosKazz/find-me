"use client";

import { useMemo } from "react";
import type { PublicProfile, UserInfo } from "@/lib/api";
import type { ProfileType } from "@/lib/templates";
import type { ThemeConfig } from "@/lib/theme";
import ProfileTemplate from "@/components/profile";

// Render at a real phone width, then scale into the ~276px screen so type sizes
// look like an actual device instead of an oversized narrow column.
const VIRTUAL_W = 372;
const SCREEN_W = 276;
const SCALE = SCREEN_W / VIRTUAL_W;

const SAMPLE_LINKS = [
  { title: "My latest work", url: "#" },
  { title: "Get in touch", url: "#" },
  { title: "Subscribe", url: "#" },
];

export default function PhonePreview({
  user,
  theme,
  profileType,
}: {
  user: UserInfo;
  theme: ThemeConfig;
  profileType: ProfileType;
}) {
  // Synthesize the public profile the templates expect from the live edits.
  const profile = useMemo<PublicProfile>(
    () => ({
      username: user.username,
      displayName: user.displayName,
      bio: user.bio,
      avatarUrl: user.avatarUrl,
      socials: user.socials,
      theme,
      profileType,
      templateData: user.templateData,
      links: SAMPLE_LINKS,
    }),
    [user, theme, profileType],
  );

  return (
    <div className="mx-auto w-[290px]">
      <p className="mb-3 text-center text-[11px] font-bold uppercase tracking-wider text-ink-soft/60">
        Live preview
      </p>
      <div className="overflow-hidden rounded-[2.4rem] border-[7px] border-ink/90 shadow-pop">
        {/* notch */}
        <div className="relative bg-ink/90">
          <div className="absolute left-1/2 top-1.5 h-1 w-14 -translate-x-1/2 rounded-full bg-white/30" />
        </div>
        {/* screen: the real template is rendered at a virtual phone width and
            scaled down so type proportions match an actual device. */}
        <div className="h-[560px] overflow-hidden">
          <div
            className="overflow-y-auto [&_main>div]:!min-h-full [&_main]:!min-h-full"
            style={{
              width: VIRTUAL_W,
              height: 560 / SCALE,
              transform: `scale(${SCALE})`,
              transformOrigin: "top left",
            }}
          >
            <ProfileTemplate profile={profile} />
          </div>
        </div>
      </div>
    </div>
  );
}
