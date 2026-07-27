"use client";

import type { PublicProfile } from "@/lib/api";
import ContentBlocks from "./ContentBlocks";
import ProfileTabs from "./ProfileTabs";
import { Avatar, Ext, FindMeBadge, FRAME, frameColors, profileBits } from "./shared";

const TILE_COLORS = [
  "bg-coral text-white",
  "bg-sun text-ink",
  "bg-mint text-ink",
  "bg-sky text-white",
  "bg-lilac text-white",
  "bg-rose text-ink",
];

export default function CreatorTemplate({ profile }: { profile: PublicProfile }) {
  const { name, initial, socials } = profileBits(profile);
  const d = profile.templateData ?? {};
  const stats = d.stats ?? [];
  const frame = frameColors("#fbf7f0", false);

  return (
    <main className="@container min-h-dvh w-full" style={{ background: frame.backdrop }}>
      <div
        className={`${FRAME} max-w-[600px] text-ink`}
        style={{ background: frame.card, borderColor: frame.borderColor }}
      >
        {/* playful blobs */}
        <div aria-hidden className="pointer-events-none absolute -left-24 top-10 size-72 rounded-full bg-rose/40 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -right-24 top-64 size-72 rounded-full bg-sun/40 blur-3xl" />

        <div className="relative flex w-full flex-1 flex-col px-6 pb-16 pt-16 sm:pt-24">
        {/* header */}
        <header className="animate-[fadeUp_0.5s_ease-out] flex flex-col items-center text-center">
          <div className="relative">
            <span aria-hidden className="absolute -inset-2 rounded-full bg-[conic-gradient(from_120deg,#ff6957,#ffc53d,#2fd18c,#5aa7ff,#a78bfa,#ff8ed2,#ff6957)] animate-spin-slower" />
            <Avatar
              profile={profile}
              name={name}
              initial={initial}
              className="relative size-28 rounded-full bg-white text-4xl text-coral ring-4 ring-cream"
            />
          </div>
          <h1 className="mt-6 font-hero text-[clamp(2.2rem,7vw,3.2rem)] leading-none tracking-tight">
            {name}
          </h1>
          {d.tagline && (
            <p className="mt-2 inline-block -rotate-1 rounded-lg bg-ink px-3 py-1 text-[13px] font-bold text-cream">
              {d.tagline}
            </p>
          )}
          {profile.bio && (
            <p className="mt-3 max-w-lg text-base font-semibold leading-relaxed text-ink-soft">{profile.bio}</p>
          )}
        </header>

        {/* follower stats */}
        {stats.length > 0 && (
          <section className="mt-8" aria-label="Audience">
            <div className="flex flex-wrap items-stretch justify-center gap-3">
              {stats.map((s, i) => (
                <div
                  key={`${s.platform}-${i}`}
                  className={`min-w-[104px] flex-1 rounded-2xl px-4 py-4 text-center shadow-card transition-transform duration-300 hover:-translate-y-1 ${
                    TILE_COLORS[i % TILE_COLORS.length]
                  } ${i % 2 === 0 ? "rotate-[-1.2deg]" : "rotate-[1.2deg]"}`}
                >
                  <p className="font-title text-2xl font-bold leading-none">{s.count}</p>
                  <p className="mt-1.5 text-[11px] font-bold uppercase tracking-wider opacity-80">
                    {s.label || s.platform}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* social bento */}
        {socials.length > 0 && (
          <section className="mt-8" aria-label="Social profiles">
            <div className="grid grid-cols-2 gap-3">
              {socials.map((s, i) => (
                <Ext
                  key={s.id}
                  href={s.href}
                  label={s.label}
                  className={`group flex items-center gap-3 rounded-2xl p-4 shadow-card transition-all duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 hover:shadow-soft ${
                    TILE_COLORS[(i + 1) % TILE_COLORS.length]
                  }`}
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/25 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 [&>svg]:size-[18px]">
                    {s.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold">{s.label}</span>
                    <span className="block text-[11px] font-semibold opacity-75">Follow me →</span>
                  </span>
                </Ext>
              ))}
            </div>
          </section>
        )}

        {/* latest drops (links) + shop */}
        {(profile.links.length > 0 || (d.collections?.length ?? 0) > 0 || (d.shopProducts?.length ?? 0) > 0) && (
          <section className="mt-9" aria-label="Latest links">
            <ProfileTabs
              collections={d.collections ?? []}
              products={d.shopProducts ?? []}
              username={profile.username}
              avatarUrl={profile.avatarUrl}
              affiliate={profile.templateData?.affiliate}
              theme={{ dark: false, textColor: "#23203a", subColor: "#5f5b78" }}
              linksSlot={
                <>
                  <h2 className="mb-4 text-center text-[12px] font-bold uppercase tracking-[0.24em] text-ink-soft">
                    ✦ Latest drops ✦
                  </h2>
                  <div className="flex flex-col gap-3.5">
                    <ContentBlocks
                      links={profile.links}
                      renderLink={(link, i, children) => (
                        <Ext
                          href={link.url ?? "#"}
                          className="animate-[fadeUp_0.5s_ease-out_both] group flex min-h-[58px] items-center justify-between rounded-full border-2 border-ink bg-white px-6 py-2 text-[15px] font-bold shadow-[4px_4px_0_0_#23203a] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#23203a] active:translate-y-0.5 active:shadow-[2px_2px_0_0_#23203a]"
                          style={{ animationDelay: `${0.05 * (i + 1)}s` }}
                        >
                          <span className="min-w-0 flex-1 [&>span]:justify-start [&>span]:text-left">{children}</span>
                          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-coral text-sm text-white transition-transform duration-300 group-hover:rotate-[-20deg]" aria-hidden>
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
            <FindMeBadge />
          </div>
        </div>
      </div>
    </main>
  );
}
