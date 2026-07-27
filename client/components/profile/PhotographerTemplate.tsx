"use client";

import type { PublicProfile } from "@/lib/api";
import ContentBlocks from "./ContentBlocks";
import ProfileTabs from "./ProfileTabs";
import { Avatar, Ext, FindMeBadge, FRAME, frameColors, orderSocials, profileBits, SocialRow } from "./shared";

export default function PhotographerTemplate({ profile }: { profile: PublicProfile }) {
  const { name, initial, socials } = profileBits(profile);
  const d = profile.templateData ?? {};
  const gallery = d.gallery ?? [];
  const masterpieces = gallery.filter((g) => g.featured);
  const shots = gallery.filter((g) => !g.featured);
  const featured = orderSocials(socials, ["instagram", "behance", "x"]);
  const frame = frameColors("#0f0e13", true);

  return (
    <main className="@container min-h-dvh w-full" style={{ background: frame.backdrop }}>
      <div
        className={`${FRAME} max-w-[880px] px-5 pb-16 pt-16 text-[#f2efe9] sm:px-8 sm:pt-24`}
        style={{ background: frame.card, borderColor: frame.borderColor }}
      >
        {/* editorial header */}
        <header className="animate-[fadeUp_0.6s_ease-out] flex flex-col items-center text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.4em] text-[#f2efe9]/45">
            Photography
          </p>
          <h1 className="mt-4 font-title text-[clamp(2.4rem,7vw,4rem)] font-semibold leading-none tracking-tight">
            {name}
          </h1>
          {profile.bio && (
            <p className="mt-4 max-w-lg text-[15px] font-semibold leading-relaxed text-[#f2efe9]/60">{profile.bio}</p>
          )}
          <div className="mt-6 flex items-center gap-4">
            <Avatar
              profile={profile}
              name={name}
              initial={initial}
              className="size-12 rounded-full bg-white/10 text-lg ring-1 ring-white/20"
            />
            <span aria-hidden className="h-px w-10 bg-white/20" />
            <SocialRow
              socials={featured}
              itemClass="size-10 rounded-full border border-white/15 text-[#f2efe9]/80 hover:border-white/50 hover:text-white"
            />
          </div>
        </header>

        {/* masterpieces — full-bleed feature */}
        {masterpieces.length > 0 && (
          <section className="mt-14" aria-label="Featured work">
            <div className="mb-5 flex items-baseline justify-between">
              <h2 className="font-title text-lg font-semibold tracking-tight">Selected works</h2>
              <span aria-hidden className="text-[11px] uppercase tracking-[0.3em] text-[#f2efe9]/40">
                {String(masterpieces.length).padStart(2, "0")}
              </span>
            </div>
            <div className="flex flex-col gap-8">
              {masterpieces.map((g, i) => (
                <figure key={`${g.url}-${i}`} className="animate-[fadeUp_0.6s_ease-out_both]" style={{ animationDelay: `${0.08 * i}s` }}>
                  <div className="overflow-hidden rounded-md">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={g.url}
                      alt={g.caption || `Featured photograph ${i + 1} by ${name}`}
                      loading={i === 0 ? "eager" : "lazy"}
                      className="w-full object-cover transition-transform duration-700 hover:scale-[1.015]"
                    />
                  </div>
                  {g.caption && (
                    <figcaption className="mt-3 flex items-baseline gap-3 text-[12px] text-[#f2efe9]/55">
                      <span aria-hidden className="h-px w-6 bg-white/25" />
                      {g.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* masonry gallery */}
        {shots.length > 0 && (
          <section className="mt-14" aria-label="Gallery">
            <h2 className="mb-5 font-title text-lg font-semibold tracking-tight">Gallery</h2>
            <div className="columns-2 gap-3 sm:columns-3">
              {shots.map((g, i) => (
                <figure key={`${g.url}-${i}`} className="mb-3 break-inside-avoid overflow-hidden rounded-md">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={g.url}
                    alt={g.caption || `Photograph ${i + 1} by ${name}`}
                    loading="lazy"
                    className="w-full object-cover transition duration-500 hover:scale-[1.03] hover:opacity-90"
                  />
                </figure>
              ))}
            </div>
          </section>
        )}

        {gallery.length === 0 && (
          <p className="mt-14 text-center text-sm text-[#f2efe9]/50">
            The gallery is being curated — check back soon.
          </p>
        )}

        {/* links — quiet editorial index (+ shop) */}
        {(profile.links.length > 0 || (d.collections?.length ?? 0) > 0 || (d.shopProducts?.length ?? 0) > 0) && (
          <section className="mx-auto mt-14 w-full max-w-[480px]" aria-label="Links">
            <ProfileTabs
              collections={d.collections ?? []}
              products={d.shopProducts ?? []}
              username={profile.username}
              avatarUrl={profile.avatarUrl}
              affiliate={profile.templateData?.affiliate}
              theme={{ dark: true, textColor: "#f2efe9", subColor: "rgba(242,239,233,0.5)" }}
              linksSlot={
                <div className="flex flex-col gap-2">
                  <ContentBlocks
                    links={profile.links}
                    dark
                    textColor="#f2efe9"
                    subColor="rgba(242,239,233,0.5)"
                    renderLink={(link, i, children) => (
                      <Ext
                        href={link.url ?? "#"}
                        className="group flex min-h-[54px] items-center justify-between border-b border-white/12 py-2 transition-colors hover:border-white/40"
                      >
                        <span className="min-w-0 flex-1 text-[15px] font-medium tracking-wide [&>span]:justify-start [&>span]:text-left">{children}</span>
                        <span className="text-[#f2efe9]/40 transition-all duration-200 group-hover:translate-x-1 group-hover:text-white" aria-hidden>
                          →
                        </span>
                      </Ext>
                    )}
                  />
                </div>
              }
            />
          </section>
        )}

        <div className="flex justify-center">
          <FindMeBadge tone="dark" />
        </div>
      </div>
    </main>
  );
}
