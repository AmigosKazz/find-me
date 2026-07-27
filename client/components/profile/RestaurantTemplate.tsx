"use client";

import type { PublicProfile } from "@/lib/api";
import ContentBlocks from "./ContentBlocks";
import ProfileTabs from "./ProfileTabs";
import { Avatar, Ext, FindMeBadge, FRAME, frameColors, profileBits, SocialRow } from "./shared";

export default function RestaurantTemplate({ profile }: { profile: PublicProfile }) {
  const { name, initial, socials } = profileBits(profile);
  const d = profile.templateData ?? {};
  const gallery = d.gallery ?? [];
  const hours = d.hours ?? [];
  const mapsHref =
    d.mapsUrl ||
    (d.address ? `https://www.google.com/maps?q=${encodeURIComponent(d.address)}` : null);
  const mapsEmbed = d.address
    ? `https://www.google.com/maps?q=${encodeURIComponent(d.address)}&output=embed`
    : null;

  const frame = frameColors("#fdf3ec", false);

  return (
    <main className="@container min-h-dvh w-full" style={{ background: frame.backdrop }}>
      <div
        className={`${FRAME} max-w-[640px] px-6 pb-16 pt-14 text-ink sm:pt-20`}
        style={{ background: frame.card, borderColor: frame.borderColor }}
      >
        {/* header */}
        <header className="animate-[fadeUp_0.5s_ease-out] flex flex-col items-center text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.4em] text-wine/70">
            ❖ Welcome ❖
          </p>
          <Avatar
            profile={profile}
            name={name}
            initial={initial}
            className="mt-5 size-24 rounded-full bg-white text-3xl text-wine shadow-card ring-4 ring-white"
          />
          <h1 className="mt-4 font-hero text-[clamp(2.2rem,7vw,3.2rem)] leading-none tracking-tight text-wine">
            {name}
          </h1>
          {d.tagline && (
            <p className="mt-2 text-sm font-semibold italic text-ink-soft">{d.tagline}</p>
          )}
          {profile.bio && (
            <p className="mt-3 max-w-lg text-base font-semibold leading-relaxed text-ink-soft">{profile.bio}</p>
          )}
        </header>

        {/* primary actions */}
        <section className="mt-8 grid grid-cols-2 gap-3" aria-label="Quick actions">
          {d.menuUrl && (
            <Ext
              href={d.menuUrl}
              className="col-span-2 flex min-h-[56px] items-center justify-center gap-2 rounded-full bg-wine px-6 text-[15px] font-bold text-white shadow-pop transition-transform duration-200 hover:scale-[1.02]"
            >
              ❖ View menu & prices
            </Ext>
          )}
          {mapsHref && (
            <Ext
              href={mapsHref}
              className="flex min-h-[52px] items-center justify-center gap-2 rounded-full border-2 border-wine/25 bg-white px-4 text-[14px] font-bold text-wine transition-all duration-200 hover:border-wine hover:bg-wine/5"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              Directions
            </Ext>
          )}
          {d.phone && (
            <a
              href={`tel:${d.phone.replace(/[^+\d]/g, "")}`}
              className={`flex min-h-[52px] items-center justify-center gap-2 rounded-full border-2 border-wine/25 bg-white px-4 text-[14px] font-bold text-wine transition-all duration-200 hover:border-wine hover:bg-wine/5 ${
                !mapsHref ? "col-span-2" : ""
              }`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
              </svg>
              Call us
            </a>
          )}
        </section>

        {/* photo strip */}
        {gallery.length > 0 && (
          <section className="mt-9 -mx-6" aria-label="Photos">
            <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {gallery.map((g, i) => (
                <figure
                  key={`${g.url}-${i}`}
                  className={`shrink-0 snap-center overflow-hidden rounded-[1.4rem] shadow-card ${
                    i % 2 === 0 ? "rotate-[-1deg]" : "rotate-[1deg]"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={g.url}
                    alt={g.caption || `Photo ${i + 1} — ${name}`}
                    loading="lazy"
                    className="h-52 w-64 object-cover transition-transform duration-500 hover:scale-105"
                  />
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* opening hours */}
        {hours.length > 0 && (
          <section className="mt-9" aria-label="Opening hours">
            <div className="rounded-[1.6rem] bg-white p-6 shadow-card ring-1 ring-wine/10">
              <h2 className="flex items-center gap-2 font-title text-lg font-bold text-wine">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
                Opening hours
              </h2>
              <dl className="mt-4">
                {hours.map((h, i) => (
                  <div
                    key={`${h.day}-${i}`}
                    className="flex items-baseline justify-between gap-4 border-b border-dashed border-ink/10 py-2.5 text-sm last:border-b-0"
                  >
                    <dt className="font-bold">{h.day}</dt>
                    <dd className="font-semibold text-ink-soft">{h.open}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        )}

        {/* map + address */}
        {(mapsEmbed || d.address) && (
          <section className="mt-6" aria-label="Location">
            <div className="overflow-hidden rounded-[1.6rem] bg-white shadow-card ring-1 ring-wine/10">
              {mapsEmbed && (
                <div className="aspect-[16/9]">
                  <iframe
                    src={mapsEmbed}
                    title={`Map — ${name}`}
                    className="size-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              )}
              {d.address && (
                <p className="flex items-center gap-2 px-5 py-4 text-sm font-semibold text-ink-soft">
                  <span className="text-wine" aria-hidden>❖</span>
                  {d.address}
                </p>
              )}
            </div>
          </section>
        )}

        {/* links + shop */}
        {(profile.links.length > 0 || (d.collections?.length ?? 0) > 0 || (d.shopProducts?.length ?? 0) > 0) && (
          <section className="mt-9" aria-label="Links">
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
                        className="flex min-h-[54px] items-center justify-center rounded-full bg-white px-5 py-2 text-center text-[15px] font-semibold shadow-card ring-1 ring-wine/10 transition-all duration-200 hover:-translate-y-0.5 hover:ring-wine/40"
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

        <SocialRow
          socials={socials}
          className="mt-8 justify-center"
          itemClass="size-10 rounded-full bg-white text-wine shadow-sm ring-1 ring-wine/10 hover:bg-wine hover:text-white"
        />

        <div className="flex justify-center">
          <FindMeBadge />
        </div>
      </div>
    </main>
  );
}
