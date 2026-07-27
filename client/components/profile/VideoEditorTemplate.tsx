"use client";

import type { PublicProfile } from "@/lib/api";
import { toEmbedUrl } from "@/lib/templates";
import ContentBlocks from "./ContentBlocks";
import ProfileTabs from "./ProfileTabs";
import { Avatar, Ext, FindMeBadge, FRAME, frameColors, orderSocials, profileBits, SocialRow } from "./shared";

function FilmStrip() {
  return (
    <div aria-hidden className="flex h-6 items-center gap-2 overflow-hidden opacity-25">
      {Array.from({ length: 24 }).map((_, i) => (
        <span key={i} className="h-3.5 w-6 shrink-0 rounded-[3px] border border-white/60" />
      ))}
    </div>
  );
}

export default function VideoEditorTemplate({ profile }: { profile: PublicProfile }) {
  const { name, initial, socials } = profileBits(profile);
  const d = profile.templateData ?? {};
  const showreel = toEmbedUrl(d.showreelUrl);
  const videos = (d.videos ?? [])
    .map((v) => ({ ...v, embed: toEmbedUrl(v.url) }))
    .filter((v) => v.title || v.embed);
  const featured = orderSocials(socials, ["youtube", "instagram", "x"]);
  const frame = frameColors("#0c0b11", true);

  return (
    <main className="@container min-h-dvh w-full" style={{ background: frame.backdrop }}>
      <div
        className={`${FRAME} max-w-[760px] px-5 pb-16 pt-14 text-white sm:px-8 sm:pt-20`}
        style={{ background: frame.card, borderColor: frame.borderColor }}
      >
        <FilmStrip />

        {/* header */}
        <header className="animate-[fadeUp_0.5s_ease-out] mt-8 flex items-center gap-5">
          <Avatar
            profile={profile}
            name={name}
            initial={initial}
            className="size-16 rounded-2xl bg-white/10 text-xl ring-1 ring-white/15 sm:size-20"
          />
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-royal">
              {d.tagline || "Video editor"}
            </p>
            <h1 className="mt-1 font-title text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              {name}
            </h1>
          </div>
        </header>
        {profile.bio && (
          <p className="mt-4 max-w-xl text-[15px] font-semibold leading-relaxed text-white/60">{profile.bio}</p>
        )}

        <SocialRow
          socials={featured}
          className="mt-6"
          itemClass="size-11 rounded-xl border border-white/12 bg-white/[0.06] text-white hover:border-royal hover:text-sky"
        />

        {/* showreel */}
        {showreel && (
          <section className="mt-10" aria-label="Showreel">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="relative flex size-2.5" aria-hidden>
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-coral opacity-60" />
                <span className="relative inline-flex size-2.5 rounded-full bg-coral" />
              </span>
              <h2 className="text-[12px] font-bold uppercase tracking-[0.28em] text-white/70">Showreel</h2>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/12 bg-black shadow-[0_32px_64px_-24px_rgba(38,101,214,0.35)]">
              <div className="aspect-video">
                <iframe
                  src={showreel}
                  title={`${name} — showreel`}
                  className="size-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </section>
        )}

        {/* video portfolio */}
        {videos.length > 0 && (
          <section className="mt-10" aria-label="Video portfolio">
            <h2 className="text-[12px] font-bold uppercase tracking-[0.28em] text-white/70">Recent cuts</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {videos.map((v, i) => (
                <article key={`${v.url}-${i}`} className="group overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition-colors hover:border-white/25">
                  {v.embed ? (
                    <div className="aspect-video bg-black">
                      <iframe
                        src={v.embed}
                        title={v.title || `Video ${i + 1}`}
                        className="size-full"
                        loading="lazy"
                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  ) : (
                    <Ext href={v.url} className="grid aspect-video place-items-center bg-black/60 text-white/60 transition-colors group-hover:text-white">
                      <span className="grid size-12 place-items-center rounded-full border border-white/30 pl-1 text-lg" aria-hidden>▶</span>
                    </Ext>
                  )}
                  {v.title && (
                    <p className="flex items-center justify-between px-4 py-3 text-[13.5px] font-semibold">
                      {v.title}
                      <span className="text-[11px] text-white/35" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                    </p>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {/* links + shop */}
        {(profile.links.length > 0 || (d.collections?.length ?? 0) > 0 || (d.shopProducts?.length ?? 0) > 0) && (
          <section className="mt-10" aria-label="Links">
            <ProfileTabs
              collections={d.collections ?? []}
              products={d.shopProducts ?? []}
              username={profile.username}
              avatarUrl={profile.avatarUrl}
              affiliate={profile.templateData?.affiliate}
              theme={{ dark: true, textColor: "rgba(255,255,255,0.9)", subColor: "rgba(255,255,255,0.55)" }}
              linksSlot={
                <div className="flex flex-col gap-3">
                  <ContentBlocks
                    links={profile.links}
                    dark
                    textColor="rgba(255,255,255,0.9)"
                    subColor="rgba(255,255,255,0.55)"
                    renderLink={(link, i, children) => (
                      <Ext
                        href={link.url ?? "#"}
                        className="group flex min-h-[54px] items-center justify-between rounded-xl border border-white/12 bg-white/[0.05] px-5 py-2 text-[15px] font-semibold transition-all duration-200 hover:border-royal hover:bg-royal/15"
                      >
                        <span className="min-w-0 flex-1 [&>span]:justify-start [&>span]:text-left">{children}</span>
                        <span className="text-sky opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden>→</span>
                      </Ext>
                    )}
                  />
                </div>
              }
            />
          </section>
        )}

        <div className="mt-10">
          <FilmStrip />
        </div>
        <div className="flex justify-center">
          <FindMeBadge tone="dark" />
        </div>
      </div>
    </main>
  );
}
