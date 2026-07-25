"use client";

import { useMemo } from "react";
import type { PublicLink, PublicProfile, UserInfo } from "@/lib/api";
import type { ProfileType } from "@/lib/templates";
import type { ThemeConfig } from "@/lib/theme";
import ProfileTemplate from "@/components/profile";
import { ProfilePreviewContext } from "@/components/profile/PreviewContext";

// Render at a real phone width, then scale into the device screen so type sizes
// look like an actual phone instead of an oversized narrow column.
const VIRTUAL_W = 372;
const SCREEN_W = 320;
const SCREEN_H = 660;
const SCALE = SCREEN_W / VIRTUAL_W;

const SAMPLE_LINKS: PublicLink[] = [
  { id: "sample-1", title: "My latest work", url: "#", type: "link", data: null },
  { id: "sample-2", title: "Get in touch", url: "#", type: "link", data: null },
  { id: "sample-3", title: "Subscribe", url: "#", type: "link", data: null },
];

export default function PhonePreview({
  user,
  theme,
  profileType,
  links,
}: {
  user: UserInfo;
  theme: ThemeConfig;
  profileType: ProfileType;
  links?: PublicLink[];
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
      links: links ?? SAMPLE_LINKS,
    }),
    [user, theme, profileType, links],
  );

  return (
    <div
      className="overflow-hidden rounded-[2.6rem] border-[8px] border-ink/90 shadow-pop"
      style={{ width: SCREEN_W + 16 }}
    >
      {/* notch */}
      <div className="relative bg-ink/90">
        <div className="absolute left-1/2 top-1.5 h-1 w-16 -translate-x-1/2 rounded-full bg-white/30" />
      </div>
      <div className="rounded-b-[2.1rem]" style={{ height: SCREEN_H, overflow: "hidden" }}>
        <div
          className="overflow-x-hidden overflow-y-auto [&_main>div]:!flex-1 [&_main>div]:!min-h-0 [&_main>div]:!overflow-visible [&_main]:!flex [&_main]:!flex-col [&_main]:!min-h-full"
          style={{
            width: VIRTUAL_W,
            height: SCREEN_H / SCALE,
            transform: `scale(${SCALE})`,
            transformOrigin: "top left",
          }}
        >
          <ProfilePreviewContext.Provider value={true}>
            <ProfileTemplate profile={profile} />
          </ProfilePreviewContext.Provider>
        </div>
      </div>
    </div>
  );
}
