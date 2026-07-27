"use client";

import type { PublicProfile } from "@/lib/api";
import ContentBlocks from "./ContentBlocks";
import ProfileTabs from "./ProfileTabs";
import { Avatar, Ext, FindMeBadge, FRAME, frameColors, profileBits, SocialRow } from "./shared";

export default function CoachTemplate({ profile }: { profile: PublicProfile }) {
  const { name, initial, socials } = profileBits(profile);
  const d = profile.templateData ?? {};
  const offers = d.offers ?? [];
  const testimonials = d.testimonials ?? [];
  const booking = d.bookingUrl;
  const frame = frameColors("#fbf7f0", false);

  return (
    <main className="@container min-h-dvh w-full" style={{ background: frame.backdrop }}>
      <div
        className={`${FRAME} max-w-[640px] text-ink`}
        style={{ background: frame.card, borderColor: frame.borderColor }}
      >
        {/* soft mint wash behind the header */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(70%_100%_at_50%_0%,#cdf1e0_0%,transparent_75%)]" />

        <div className="relative flex w-full flex-1 flex-col px-6 pb-28 pt-16 sm:pt-24">
        {/* header */}
        <header className="animate-[fadeUp_0.5s_ease-out] flex flex-col items-center text-center">
          <div className="relative">
            <Avatar
              profile={profile}
              name={name}
              initial={initial}
              className="size-28 rounded-full bg-white text-4xl text-forest shadow-card ring-4 ring-white"
            />
            <span
              className="absolute -bottom-1 -right-1 grid size-9 place-items-center rounded-full bg-forest text-sm text-white shadow-sm ring-2 ring-cream"
              aria-hidden
            >
              ✦
            </span>
          </div>
          <h1 className="mt-5 font-hero text-[clamp(2rem,6vw,2.8rem)] leading-tight tracking-tight">
            {name}
          </h1>
          {d.tagline && (
            <p className="mt-1 text-sm font-bold uppercase tracking-[0.18em] text-forest">{d.tagline}</p>
          )}
          {profile.bio && (
            <p className="mt-3 max-w-lg text-base font-semibold leading-relaxed text-ink-soft">{profile.bio}</p>
          )}

          {booking && (
            <Ext
              href={booking}
              className="group mt-6 inline-flex h-14 items-center gap-2 rounded-full bg-forest px-8 text-[15px] font-bold text-white shadow-pop transition-all duration-300 hover:scale-[1.03] active:scale-95"
            >
              Book a session
              <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>→</span>
            </Ext>
          )}

          <SocialRow
            socials={socials}
            className="mt-6 justify-center"
            itemClass="size-10 rounded-full bg-ink/[0.06] text-ink hover:bg-forest hover:text-white"
          />
        </header>

        {/* offers */}
        {offers.length > 0 && (
          <section className="mt-12" aria-label="Offers and pricing">
            <h2 className="text-center font-title text-xl font-bold">Ways to work with me</h2>
            <div className="mt-5 flex flex-col gap-4">
              {offers.map((o, i) => {
                const highlight = Boolean(o.highlight);
                const card = (
                  <article
                    className={`group relative overflow-hidden rounded-[1.6rem] p-6 transition-all duration-300 hover:-translate-y-1 ${
                      highlight
                        ? "bg-forest text-white shadow-pop"
                        : "bg-white text-ink shadow-card ring-1 ring-ink/5"
                    }`}
                  >
                    {highlight && (
                      <span className="absolute right-5 top-5 rounded-full bg-sun px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-ink">
                        Popular
                      </span>
                    )}
                    <div className="flex items-baseline justify-between gap-4 pr-16">
                      <h3 className="font-title text-lg font-bold leading-snug">{o.name}</h3>
                    </div>
                    {o.description && (
                      <p className={`mt-2 text-sm leading-relaxed ${highlight ? "text-white/80" : "text-ink-soft"}`}>
                        {o.description}
                      </p>
                    )}
                    <div className="mt-4 flex items-center justify-between">
                      {o.price && (
                        <p className={`font-title text-2xl font-bold ${highlight ? "text-sun" : "text-forest"}`}>
                          {o.price}
                        </p>
                      )}
                      {(o.url || booking) && (
                        <span
                          className={`inline-flex items-center gap-1 text-sm font-bold ${
                            highlight ? "text-white" : "text-forest"
                          }`}
                        >
                          Choose
                          <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>→</span>
                        </span>
                      )}
                    </div>
                  </article>
                );
                const href = o.url || booking;
                return href ? (
                  <Ext key={`${o.name}-${i}`} href={href} className="block">
                    {card}
                  </Ext>
                ) : (
                  <div key={`${o.name}-${i}`}>{card}</div>
                );
              })}
            </div>
          </section>
        )}

        {/* testimonials */}
        {testimonials.length > 0 && (
          <section className="mt-12" aria-label="Testimonials">
            <h2 className="text-center font-title text-xl font-bold">What clients say</h2>
            <div className="mt-5 flex flex-col gap-4">
              {testimonials.map((t, i) => (
                <figure
                  key={i}
                  className={`max-w-[92%] rounded-[1.4rem] bg-white p-5 shadow-card ring-1 ring-ink/5 ${
                    i % 2 === 0 ? "self-start rounded-bl-md" : "self-end rounded-br-md"
                  }`}
                >
                  <blockquote className="text-[14.5px] leading-relaxed text-ink">
                    <span aria-hidden className="mr-1 font-title text-xl font-bold text-mint">“</span>
                    {t.quote}
                    <span aria-hidden className="ml-0.5 font-title text-xl font-bold text-mint">”</span>
                  </blockquote>
                  {(t.author || t.role) && (
                    <figcaption className="mt-3 text-[12.5px] font-bold text-ink-soft">
                      {t.author}
                      {t.role && <span className="font-medium text-ink-soft/70"> — {t.role}</span>}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* links + shop */}
        {(profile.links.length > 0 || (d.collections?.length ?? 0) > 0 || (d.shopProducts?.length ?? 0) > 0) && (
          <section className="mt-12" aria-label="Links">
            <ProfileTabs
              collections={d.collections ?? []}
              products={d.shopProducts ?? []}
              username={profile.username}
              avatarUrl={profile.avatarUrl}
              affiliate={profile.templateData?.affiliate}
              theme={{ dark: false, textColor: "#23203a", subColor: "#5f5b78" }}
              linksSlot={
                <div className="flex flex-col gap-3.5">
                  <ContentBlocks
                    links={profile.links}
                    renderLink={(link, i, children) => (
                      <Ext
                        href={link.url ?? "#"}
                        className="flex min-h-[54px] items-center justify-center rounded-full bg-white px-5 py-2 text-center text-[15px] font-semibold shadow-card ring-1 ring-ink/5 transition-all duration-200 hover:-translate-y-0.5 hover:ring-forest/40"
                      >
                        {children}
                      </Ext>
                    )}
                  />
                </div>
              }
            />
          </section>
        )}

          <div className="flex justify-center">
            <FindMeBadge />
          </div>
        </div>
      </div>

      {/* sticky booking bar on mobile */}
      {booking && (
        <div className="fixed inset-x-0 bottom-0 z-40 p-4 sm:hidden">
          <Ext
            href={booking}
            className="glass flex h-14 items-center justify-center gap-2 rounded-full text-[15px] font-bold text-forest shadow-pop"
          >
            <span className="grid size-6 place-items-center rounded-full bg-forest text-[11px] text-white" aria-hidden>✓</span>
            Book a session
          </Ext>
        </div>
      )}
    </main>
  );
}
