"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { api, ApiError, type PublicProfile } from "@/lib/api";
import ProfileTemplate from "@/components/profile";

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

  useEffect(() => {
    if (status !== "ready" || !profile) return;
    document.title = `@${profile.username} · find-me`;
    api.track({ username: profile.username, type: "view" });

    const idByHref = new Map<string, string>();
    for (const link of profile.links) {
      if (link.url) idByHref.set(link.url, link.id);
    }
    function onClick(e: MouseEvent) {
      const anchor = (e.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;
      const linkId = idByHref.get(anchor.getAttribute("href") ?? "") ?? idByHref.get(anchor.href);
      if (linkId) api.track({ username: profile!.username, type: "click", linkId });
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [status, profile]);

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

  return <ProfileTemplate profile={profile} />;
}
