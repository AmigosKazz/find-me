"use client";

import type { PublicProfile } from "@/lib/api";
import ContentBlocks from "./ContentBlocks";
import ProfileTabs from "./ProfileTabs";
import { Avatar, Ext, FindMeBadge, FRAME, frameColors, profileBits, SocialRow } from "./shared";

function Awning() {
  return (
    <div
      aria-hidden
      className="h-5 w-full rounded-b-2xl shadow-sm"
      style={{
        background: "repeating-linear-gradient(90deg, #ff6957 0 28px, #fbf7f0 28px 56px)",
      }}
    />
  );
}

export default function SellerTemplate({ profile }: { profile: PublicProfile }) {
  const { name, initial, socials } = profileBits(profile);
  const d = profile.templateData ?? {};
  const products = d.products ?? [];
  const frame = frameColors("#fff6e3", false);

  return (
    <main className="@container min-h-dvh w-full" style={{ background: frame.backdrop }}>
      <div
        className={`${FRAME} max-w-[640px] text-ink`}
        style={{ background: frame.card, borderColor: frame.borderColor }}
      >
        <Awning />

        <div className="relative flex w-full flex-1 flex-col px-6 pb-16 pt-10 sm:pt-14">
        {/* shop header */}
        <header className="animate-[fadeUp_0.5s_ease-out] flex flex-col items-center text-center">
          <Avatar
            profile={profile}
            name={name}
            initial={initial}
            className="size-24 rounded-[1.6rem] bg-white text-3xl text-coral shadow-card ring-1 ring-ink/5"
          />
          <h1 className="mt-5 font-hero text-[clamp(2rem,6vw,2.8rem)] leading-tight tracking-tight">
            {name}
          </h1>
          {d.tagline && (
            <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-sun px-3.5 py-1 text-[12.5px] font-bold text-ink">
              ◆ {d.tagline}
            </p>
          )}
          {profile.bio && (
            <p className="mt-3 max-w-lg text-base font-semibold leading-relaxed text-ink-soft">{profile.bio}</p>
          )}
          <SocialRow
            socials={socials}
            className="mt-5 justify-center"
            itemClass="size-10 rounded-full bg-white text-ink shadow-sm ring-1 ring-ink/5 hover:bg-coral hover:text-white"
          />
        </header>

        {/* product showcase */}
        {products.length > 0 && (
          <section className="mt-10" aria-label="Products">
            <div className="mb-4 flex items-center gap-3">
              <h2 className="font-title text-lg font-bold">The shop</h2>
              <span aria-hidden className="h-px flex-1 bg-ink/15" />
              <span className="text-[12px] font-bold text-ink-soft">
                {products.length} item{products.length > 1 ? "s" : ""}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
              {products.map((p, i) => {
                const card = (
                  <article className="group flex h-full flex-col overflow-hidden rounded-[1.4rem] bg-white shadow-card ring-1 ring-ink/5 transition-all duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 hover:shadow-soft">
                    <div className="relative aspect-square overflow-hidden bg-cream-2">
                      {p.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={p.image}
                          alt={p.name}
                          loading="lazy"
                          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <span className="grid size-full place-items-center text-3xl text-ink/20" aria-hidden>◆</span>
                      )}
                      {p.price && (
                        <span className="absolute left-2.5 top-2.5 rounded-full bg-sun px-2.5 py-1 text-[12px] font-bold text-ink shadow-sm">
                          {p.price}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-3.5">
                      <h3 className="text-[14px] font-bold leading-snug">{p.name}</h3>
                      {p.description && (
                        <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-ink-soft">
                          {p.description}
                        </p>
                      )}
                      {p.url && (
                        <span className="mt-auto inline-flex items-center gap-1 pt-2.5 text-[13px] font-bold text-coral">
                          Get it
                          <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>→</span>
                        </span>
                      )}
                    </div>
                  </article>
                );
                return p.url ? (
                  <Ext key={`${p.name}-${i}`} href={p.url} className="block h-full">
                    {card}
                  </Ext>
                ) : (
                  <div key={`${p.name}-${i}`} className="h-full">{card}</div>
                );
              })}
            </div>
          </section>
        )}

        {/* links + shop collections */}
        {(profile.links.length > 0 || (d.collections?.length ?? 0) > 0 || (d.shopProducts?.length ?? 0) > 0) && (
          <section className="mt-10" aria-label="Links">
            <ProfileTabs
              collections={d.collections ?? []}
              products={d.shopProducts ?? []}
              username={profile.username}
              avatarUrl={profile.avatarUrl}
              affiliate={profile.templateData?.affiliate}
              theme={{ dark: false, textColor: "#23203a", subColor: "#5f5b78" }}
              linksSlot={
                <div className="flex flex-col gap-3.5">
                  {products.length > 0 && (
                    <div className="mb-1 flex items-center gap-3">
                      <h2 className="font-title text-lg font-bold">More</h2>
                      <span aria-hidden className="h-px flex-1 bg-ink/15" />
                    </div>
                  )}
                  <ContentBlocks
                    links={profile.links}
                    renderLink={(link, i, children) => (
                      <Ext
                        href={link.url ?? "#"}
                        className="flex min-h-[54px] items-center justify-center rounded-2xl bg-white px-5 py-2 text-center text-[15px] font-semibold shadow-card ring-1 ring-ink/5 transition-all duration-200 hover:-translate-y-0.5 hover:ring-coral/50"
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
    </main>
  );
}
