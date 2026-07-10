"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import Mark from "@/components/ui/Mark";
import { FacebookIcon, InstagramIcon, TikTokIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { gifs, photos } from "@/lib/assets";

type Step = {
  id: string;
  label: string;
  icon: ReactNode;
  title: string;
  blurb: string;
  accent: string;
  panel: ReactNode;
};

function Chat({ color, children }: { color: string; children: ReactNode }) {
  return (
    <p className={`w-fit max-w-[85%] rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-sm font-medium text-white ${color}`}>
      {children}
    </p>
  );
}

function Ic({ children }: { children: ReactNode }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {children}
    </svg>
  );
}

const steps: Step[] = [
  {
    id: "video",
    label: "Video",
    icon: <Ic><path d="m22 8-6 4 6 4V8Z" /><rect x="2" y="6" width="14" height="12" rx="2" /></Ic>,
    title: "Drop your latest video, front and center",
    blurb: "Reels, YouTube, showreels — they play right on your page.",
    accent: "bg-coral",
    panel: (
      <div className="relative h-full overflow-hidden rounded-2xl">
        <img src={gifs.riders} alt="Featured video" className="size-full object-cover" />
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 rounded-xl glass px-3 py-2">
          <span className="grid size-8 place-items-center rounded-full bg-coral text-xs text-white">▶</span>
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/60">
            <div className="h-full w-1/3 rounded-full bg-coral" />
          </div>
          <span className="text-[10px] font-bold">0:42</span>
        </div>
      </div>
    ),
  },
  {
    id: "gallery",
    label: "Gallery",
    icon: <Ic><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /></Ic>,
    title: "A gallery that feels like a gallery",
    blurb: "Not thumbnails in a row. A wall of your best shots.",
    accent: "bg-sun",
    panel: (
      <div className="grid h-full grid-cols-2 grid-rows-2 gap-2">
        <img src={photos.coffee} alt="" className="size-full rounded-2xl object-cover" />
        <img src={photos.outside} alt="" className="size-full rounded-2xl object-cover" />
        <img src={photos.landscape} alt="" className="size-full rounded-2xl object-cover" />
        <div className="relative overflow-hidden rounded-2xl">
          <img src={gifs.bird} alt="" className="size-full object-cover" />
          <span className="absolute inset-0 grid place-items-center bg-ink/40 font-display text-lg font-bold text-white">
            +24
          </span>
        </div>
      </div>
    ),
  },
  {
    id: "portfolio",
    label: "Work",
    icon: <Ic><rect width="20" height="14" x="2" y="7" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></Ic>,
    title: "Your work, told like a story",
    blurb: "Case studies, projects and clients — beautifully stacked.",
    accent: "bg-lilac",
    panel: (
      <div className="flex h-full flex-col gap-2.5">
        {[
          { name: "Brand refresh — Kilima Coffee", tag: "Branding", bg: "bg-sun/30" },
          { name: "Mobile app for Wavely", tag: "UI Design", bg: "bg-sky/25" },
          { name: "Poster series '25", tag: "Print", bg: "bg-rose/30" },
        ].map((p) => (
          <div key={p.name} className={`flex flex-1 items-center justify-between rounded-2xl ${p.bg} px-4`}>
            <div>
              <p className="text-sm font-bold leading-snug">{p.name}</p>
              <p className="text-xs text-ink-soft">{p.tag}</p>
            </div>
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-xs shadow-card">↗</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "testimonials",
    label: "Love",
    icon: <Ic><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></Ic>,
    title: "Let your clients do the talking",
    blurb: "Real words from real people, styled like a conversation.",
    accent: "bg-sky",
    panel: (
      <div className="flex h-full flex-col justify-center gap-3 px-1">
        <Chat color="bg-sky">Maya redesigned our whole brand in 3 weeks 🤯</Chat>
        <div className="flex justify-end">
          <p className="w-fit rounded-2xl rounded-br-sm bg-cream-2 px-3.5 py-2.5 text-sm font-medium">
            aw thank you!! 🧡
          </p>
        </div>
        <Chat color="bg-mint">Booked her twice. Would book a third time.</Chat>
        <Chat color="bg-coral">10/10 — the portfolio page sold me instantly</Chat>
      </div>
    ),
  },
  {
    id: "booking",
    label: "Booking",
    icon: <Ic><path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" /></Ic>,
    title: "Get booked while you sleep",
    blurb: "Visitors pick a slot and pay. No back-and-forth emails.",
    accent: "bg-mint",
    panel: (
      <div className="flex h-full flex-col gap-3 rounded-2xl bg-cream-2/70 p-4">
        <p className="font-display text-sm font-bold">July 2026</p>
        <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold">
          {Array.from({ length: 21 }, (_, i) => (
            <span
              key={i}
              className={`grid aspect-square place-items-center rounded-lg ${
                i === 9 ? "bg-ink text-cream" : i % 6 === 2 ? "bg-mint/30" : "bg-white"
              }`}
            >
              {i + 1}
            </span>
          ))}
        </div>
        <div className="mt-auto flex gap-2">
          {["10:00", "14:30", "16:00"].map((t, i) => (
            <span
              key={t}
              className={`flex-1 rounded-full py-2 text-center text-xs font-bold ${
                i === 1 ? "bg-ink text-cream" : "bg-white"
              }`}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "contact",
    label: "Contact",
    icon: <Ic><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></Ic>,
    title: "Every way to reach you, one tap away",
    blurb: "Socials, email, DMs — pick your channels, skip the clutter.",
    accent: "bg-rose",
    panel: (
      <div className="flex h-full flex-col justify-center gap-3">
        <div className="grid grid-cols-4 gap-2">
          {[
            { name: "Facebook", Icon: FacebookIcon, color: "text-[#1877F2]" },
            { name: "Instagram", Icon: InstagramIcon, color: "text-[#E1306C]" },
            { name: "TikTok", Icon: TikTokIcon, color: "text-ink" },
            { name: "LinkedIn", Icon: LinkedInIcon, color: "text-[#0A66C2]" },
          ].map(({ name, Icon, color }) => (
            <span
              key={name}
              aria-label={name}
              className={`grid aspect-square place-items-center rounded-2xl bg-white shadow-card ${color}`}
            >
              <Icon className="size-6" />
            </span>
          ))}
        </div>
        <div className="rounded-2xl bg-white p-3 shadow-card">
          <p className="text-xs font-semibold text-ink-soft">say hi</p>
          <p className="text-sm font-bold">hello@mayamakes.com</p>
        </div>
        <button className="rounded-full bg-ink py-3 text-sm font-bold text-cream">Hire me</button>
      </div>
    ),
  },
];

export default function Showcase() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const stripRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const strip = stripRef.current;
    const tab = tabRefs.current[active];
    if (!strip || !tab) return;
    strip.scrollTo({
      left: tab.offsetLeft - strip.clientWidth / 2 + tab.clientWidth / 2,
      behavior: "smooth",
    });
  }, [active]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setActive(Number((e.target as HTMLElement).dataset.index));
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="showcase" className="relative px-6 py-20 sm:py-28">
      <SectionHeading
        title={<>This is what a <Mark>Find-Me</Mark> feels like</>}
        sub="No feature list. Just scroll — the page explains itself."
      />

      <div className="mx-auto mt-16 grid max-w-6xl gap-12 lg:grid-cols-2 lg:gap-20">
        {/* sticky phone */}
        <div className="order-last lg:order-first">
          <div className="sticky top-24 mx-auto w-full max-w-sm">
            <div className="rounded-[2.5rem] border border-white/80 bg-white/70 p-3 shadow-pop backdrop-blur-xl">
              <div className="overflow-hidden rounded-[1.9rem] bg-cream">
                {/* profile header */}
                <div className="flex items-center gap-3 border-b border-ink/5 px-5 py-4">
                  <img src={photos.portrait} alt="" className="size-11 rounded-full object-cover ring-2 ring-white" />
                  <div className="flex-1">
                    <p className="font-sans text-sm font-bold">Maya Chen</p>
                    <p className="text-xs text-ink-soft">find-me.io/mayamakes</p>
                  </div>
                  <span className={`size-2.5 rounded-full transition-colors duration-500 font-sans ${steps[active].accent}`} />
                </div>
                {/* tab strip */}
                <div ref={stripRef} className="flex gap-1.5 overflow-x-auto px-5 pt-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {steps.map((s, i) => (
                    <span
                      key={s.id}
                      ref={(el) => { tabRefs.current[i] = el; }}
                      className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-bold transition-all duration-500 ${
                        i === active ? `${s.accent} text-white` : "bg-ink/5 text-ink-soft"
                      }`}
                    >
                      {s.label}
                    </span>
                  ))}
                </div>
                {/* panels */}
                <div className="relative m-5 h-80">
                  {steps.map((s, i) => (
                    <div
                      key={s.id}
                      aria-hidden={i !== active}
                      className={`absolute inset-0 transition-all duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
                        i === active
                          ? "translate-y-0 scale-100 opacity-100"
                          : i < active
                            ? "-translate-y-6 scale-95 opacity-0"
                            : "translate-y-6 scale-95 opacity-0"
                      }`}
                    >
                      {s.panel}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* scroll steps */}
        <div className="flex flex-col">
          {steps.map((s, i) => (
            <div
              key={s.id}
              data-index={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className="flex min-h-[42vh] flex-col justify-center py-8 sm:py-10 lg:min-h-[64vh]"
            >
              <div
                className={`transition-all duration-500 ${
                  i === active ? "translate-x-0 opacity-100" : "translate-x-2 opacity-35"
                }`}
              >
                <span className={`grid size-14 place-items-center rounded-2xl text-white shadow-card ${s.accent}`}>
                  {s.icon}
                </span>
                <h3 className="mt-5 font-title text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{s.title}</h3>
                <p className="mt-3 max-w-md text-lg text-ink-soft">{s.blurb}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
