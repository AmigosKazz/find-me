"use client";

import type { PublicProfile } from "@/lib/api";
import ContentBlocks from "./ContentBlocks";
import ProfileTabs from "./ProfileTabs";
import { Avatar, Ext, FindMeBadge, FRAME, frameColors, orderSocials, profileBits, SocialRow } from "./shared";

const MONO = "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace";

export default function DeveloperTemplate({ profile }: { profile: PublicProfile }) {
  const { name, initial, socials } = profileBits(profile);
  const d = profile.templateData ?? {};
  const projects = d.projects ?? [];
  const stack = d.stack ?? [];
  const featured = orderSocials(socials, ["github", "linkedin", "dribbble", "behance"]);
  const frame = frameColors("#14121d", true);

  return (
    <main className="@container min-h-dvh w-full" style={{ background: frame.backdrop }}>
      <div
        className={`${FRAME} max-w-[680px] text-white`}
        style={{ background: frame.card, borderColor: frame.borderColor }}
      >
        {/* blueprint grid + glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-[#6d5df6]/25 blur-[110px]"
        />

        <div className="relative flex w-full flex-1 flex-col px-6 pb-16 pt-14 sm:pt-20">
        {/* prompt */}
        <p
          className="animate-[fadeUp_0.5s_ease-out] text-[13px] font-medium text-mint"
          style={{ fontFamily: MONO }}
        >
          <span className="text-white/40">~/</span>
          {profile.username} <span className="text-sun">$</span> whoami
          <span className="ml-1 inline-block h-[1.05em] w-[7px] translate-y-[3px] animate-pulse bg-sun/90" aria-hidden />
        </p>

        {/* header */}
        <header className="animate-[fadeUp_0.5s_ease-out_both] mt-6 flex items-start gap-5" style={{ animationDelay: "0.05s" }}>
          <Avatar
            profile={profile}
            name={name}
            initial={initial}
            className="size-20 rounded-2xl bg-white/10 text-2xl ring-1 ring-white/15 sm:size-24"
          />
          <div className="min-w-0">
            <h1 className="font-title text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              {name}
            </h1>
            {d.tagline && (
              <p className="mt-1 text-sm font-semibold text-sun" style={{ fontFamily: MONO }}>
                {d.tagline}
              </p>
            )}
            {profile.bio && (
              <p className="mt-2 max-w-lg text-[15px] font-semibold leading-relaxed text-white/65">{profile.bio}</p>
            )}
          </div>
        </header>

        <SocialRow
          socials={featured}
          className="mt-6"
          itemClass="size-11 rounded-xl border border-white/12 bg-white/[0.06] text-white hover:border-sun/60 hover:text-sun"
        />

        {/* tech stack */}
        {stack.length > 0 && (
          <section className="animate-[fadeUp_0.5s_ease-out_both] mt-9" style={{ animationDelay: "0.12s" }} aria-label="Tech stack">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/40" style={{ fontFamily: MONO }}>
              {"// stack"}
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-lg border border-white/12 bg-white/[0.05] px-3 py-1.5 text-[12.5px] font-medium text-white/85"
                  style={{ fontFamily: MONO }}
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* projects gallery */}
        {projects.length > 0 && (
          <section className="mt-10" aria-label="Projects">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/40" style={{ fontFamily: MONO }}>
              {"// selected work"}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {projects.map((p, i) => {
                const card = (
                  <article
                    className="group h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition-all duration-300 hover:-translate-y-1 hover:border-sun/50 hover:bg-white/[0.07]"
                  >
                    {p.image && (
                      <div className="aspect-[16/10] overflow-hidden border-b border-white/10">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={p.image}
                          alt={p.name}
                          loading="lazy"
                          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="p-5">
                      <p className="text-[11px] font-bold text-sun/80" style={{ fontFamily: MONO }}>
                        {String(i + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-1 font-title text-lg font-bold leading-snug">
                        {p.name}
                        {p.url && (
                          <span className="ml-1.5 inline-block text-sun transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden>
                            ↗
                          </span>
                        )}
                      </h3>
                      {p.description && (
                        <p className="mt-1.5 text-[13px] leading-relaxed text-white/60">{p.description}</p>
                      )}
                      {p.tags && p.tags.length > 0 && (
                        <p className="mt-3 text-[11px] text-mint/80" style={{ fontFamily: MONO }}>
                          {p.tags.join(" · ")}
                        </p>
                      )}
                    </div>
                  </article>
                );
                return p.url ? (
                  <Ext key={`${p.name}-${i}`} href={p.url} className="block h-full">
                    {card}
                  </Ext>
                ) : (
                  <div key={`${p.name}-${i}`}>{card}</div>
                );
              })}
            </div>
          </section>
        )}

        {/* links as an index (+ shop) */}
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
                <>
                  <h2 className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/40" style={{ fontFamily: MONO }}>
                    {"// links"}
                  </h2>
                  <div className="mt-3 flex flex-col gap-3">
                    <ContentBlocks
                      links={profile.links}
                      dark
                      textColor="rgba(255,255,255,0.9)"
                      subColor="rgba(255,255,255,0.55)"
                      renderLink={(link, i, children) => (
                        <Ext
                          href={link.url ?? "#"}
                          className="group flex min-h-[54px] items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-2 transition-colors duration-200 hover:bg-white/[0.06]"
                        >
                          <span className="flex min-w-0 flex-1 items-baseline gap-3">
                            <span className="shrink-0 text-[11px] font-bold text-white/30" style={{ fontFamily: MONO }}>
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span className="min-w-0 flex-1 truncate text-[15px] font-semibold [&>span]:justify-start">{children}</span>
                          </span>
                          <span className="shrink-0 text-sun opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden>
                            →
                          </span>
                        </Ext>
                      )}
                    />
                  </div>
                </>
              }
            />
          </section>
        )}

          <div className="flex justify-center">
            <FindMeBadge tone="dark" />
          </div>
        </div>
      </div>
    </main>
  );
}
