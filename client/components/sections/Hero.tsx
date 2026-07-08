"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import Magnetic from "@/components/ui/Magnetic";
import Marquee from "@/components/ui/Marquee";
import Reveal from "@/components/ui/Reveal";
import { gifs, photos } from "@/lib/assets";

function Floating({
  depth,
  float = "animate-float",
  className = "",
  delay = 0,
  children,
}: {
  depth: number;
  float?: string;
  className?: string;
  delay?: number;
  children: ReactNode;
}) {
  return (
    <div
      className={`absolute hidden lg:block ${className}`}
      style={{
        transform: `translate3d(calc(var(--px, 0) * ${depth}px), calc(var(--py, 0) * ${depth}px), 0)`,
        transition: "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      <div className={float} style={{ animationDelay: `${delay}s` }}>
        {children}
      </div>
    </div>
  );
}

function ProfileCard() {
  return (
    <div className="w-60 rounded-3xl glass p-5 shadow-soft">
      <div className="flex items-center gap-3">
        <img
          src={photos.portrait}
          alt="Creator avatar"
          className="size-14 rounded-full object-cover ring-2 ring-white"
        />
        <div>
          <p className="font-display text-base font-bold leading-tight">Maya Chen</p>
          <p className="text-sm text-ink-soft">@mayamakes</p>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2">
        <span className="rounded-full bg-sun/40 px-2.5 py-1 text-xs font-semibold">design</span>
        <span className="rounded-full bg-mint/25 px-2.5 py-1 text-xs font-semibold">photo</span>
        <span className="rounded-full bg-sky/25 px-2.5 py-1 text-xs font-semibold">music</span>
      </div>
      <button className="mt-4 w-full rounded-full bg-coral py-2 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.04] active:scale-95">
        Follow +
      </button>
    </div>
  );
}

function VideoCard() {
  return (
    <figure className="w-64 -rotate-3 overflow-hidden rounded-3xl bg-white p-2 shadow-soft">
      <div className="relative aspect-video overflow-hidden rounded-2xl">
        <img src={gifs.riders} alt="Video preview" className="size-full object-cover" />
        <span className="absolute left-2 top-2 rounded-full glass px-2 py-0.5 text-[11px] font-bold">
          ● REC
        </span>
        <span className="absolute bottom-2 right-2 grid size-9 place-items-center rounded-full bg-white/90 text-sm shadow-card">
          ▶
        </span>
      </div>
      <figcaption className="flex items-center justify-between px-2 pb-1 pt-2 text-xs font-semibold">
        <span>new reel dropped</span>
        <span className="text-ink-soft">12.4k ♡</span>
      </figcaption>
    </figure>
  );
}

function MusicCard() {
  return (
    <div className="flex w-56 items-center gap-3 rounded-3xl glass p-3.5 shadow-soft">
      <img
        src={gifs.emotion}
        alt="Album art"
        className="size-12 shrink-0 rounded-full object-cover animate-spin-slower"
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold">late night loops</p>
        <p className="text-xs text-ink-soft">Maya · EP</p>
      </div>
      <div className="flex h-6 items-end gap-[3px]" aria-hidden>
        {[0, 0.2, 0.4, 0.1].map((d, i) => (
          <span
            key={i}
            className="w-[4px] origin-bottom rounded-full bg-coral animate-eq"
            style={{ height: "100%", animationDelay: `${d}s` }}
          />
        ))}
      </div>
    </div>
  );
}

function BookingCard() {
  return (
    <div className="w-56 rotate-2 rounded-3xl bg-ink p-5 text-cream shadow-pop">
      <p className="text-xs font-semibold uppercase tracking-wider text-cream/60">Next opening</p>
      <p className="mt-1 font-display text-lg font-bold">Thu · 2:30 PM</p>
      <div className="mt-3 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs text-cream/70">
          <span className="size-2 animate-pulse rounded-full bg-mint" />3 spots left
        </span>
        <span className="rounded-full bg-sun px-3 py-1.5 text-xs font-bold text-ink">Book me</span>
      </div>
    </div>
  );
}

function BubbleCard() {
  return (
    <div className="relative max-w-52 rounded-3xl rounded-bl-md bg-sky/90 px-4 py-3 text-sm font-semibold text-white shadow-soft">
      your page is unreal 🤯
      <span className="absolute -bottom-2 -right-2 grid size-7 place-items-center rounded-full bg-white text-xs shadow-card">
        ❤️
      </span>
    </div>
  );
}

function PolaroidCard() {
  return (
    <figure className="w-40 rotate-6 rounded-2xl bg-white p-2 pb-3 shadow-soft">
      <img
        src={photos.coffee}
        alt="Gallery snapshot"
        className="aspect-square w-full rounded-xl object-cover"
      />
      <figcaption className="pt-2 text-center text-xs font-semibold text-ink-soft">
        shot on film 🎞️
      </figcaption>
    </figure>
  );
}

const roles = ["designers", "photographers", "musicians", "coaches", "developers", "writers", "streamers", "founders"];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const frame = useRef(0);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const { innerWidth, innerHeight } = window;
    const px = (e.clientX / innerWidth - 0.5) * 2;
    const py = (e.clientY / innerHeight - 0.5) * 2;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--px", px.toFixed(3));
      el.style.setProperty("--py", py.toFixed(3));
    });
  };

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={onMove}
      className="relative flex min-h-svh flex-col overflow-hidden pt-36 pb-10"
    >
      {/* ambient gradient blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-10 size-[34rem] rounded-full bg-rose/35 blur-3xl animate-blob" />
        <div className="absolute -right-40 top-1/4 size-[38rem] rounded-full bg-sky/30 blur-3xl animate-blob" style={{ animationDelay: "-6s" }} />
        <div className="absolute bottom-0 left-1/3 size-[30rem] rounded-full bg-sun/35 blur-3xl animate-blob" style={{ animationDelay: "-12s" }} />
        {/* mouse glow */}
        <div
          className="absolute left-1/2 top-1/2 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lilac/25 blur-3xl"
          style={{
            transform: "translate(calc(-50% + var(--px, 0) * 120px), calc(-50% + var(--py, 0) * 120px))",
            transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
      </div>

      {/* floating cards */}
      <Floating depth={26} className="left-[4%] top-[30%]" delay={0.3}><ProfileCard /></Floating>
      <Floating depth={44} float="animate-float-rot" className="right-[4%] top-[16%]"><VideoCard /></Floating>
      <Floating depth={56} className="left-[9%] bottom-[15%]" delay={1.1}><MusicCard /></Floating>
      <Floating depth={34} float="animate-float-rot" className="right-[7%] bottom-[20%]" delay={0.6}><BookingCard /></Floating>
      <Floating depth={18} className="right-[21%] top-[52%]" delay={1.6}><BubbleCard /></Floating>
      <Floating depth={38} float="animate-float-rot" className="left-[19%] top-[9%]" delay={0.9}><PolaroidCard /></Floating>

      {/* center */}
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-6 text-center">
        <Reveal variant="scale">
          <p className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm font-semibold shadow-card">
            <span className="animate-wave" aria-hidden>👋</span> Hey, this is your new homepage
          </p>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="mt-7 font-hero text-[clamp(3rem,9vw,7.5rem)] font-normal leading-[0.98] tracking-tight text-balance [font-synthesis:none]">
            Every side of <span className="grad-text">you.</span>
            <br />
            One link.
          </h1>
        </Reveal>
        <Reveal delay={220}>
          <p className="mt-6 max-w-xl text-lg text-ink-soft sm:text-xl">
            Videos, portfolio, booking, music, products — a personal page that feels like{" "}
            <em className="font-semibold not-italic text-ink">you</em>, not a list of buttons.
          </p>
        </Reveal>

        <Reveal delay={340} className="mt-9 w-full max-w-md">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex items-center gap-1 rounded-full glass p-1.5 pl-5 shadow-soft"
          >
            <label htmlFor="handle" className="shrink-0 text-sm font-semibold text-ink-soft">
              find-me.io/
            </label>
            <input
              id="handle"
              type="text"
              placeholder="yourname"
              className="w-full min-w-0 bg-transparent text-sm font-semibold outline-none placeholder:text-ink-soft/50"
            />
            <Magnetic strength={0.3}>
              <button
                type="submit"
                className="shrink-0 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-cream transition-transform duration-300 hover:scale-105 active:scale-95"
              >
                Claim it →
              </button>
            </Magnetic>
          </form>
        </Reveal>

        <Reveal delay={440}>
          <p className="mt-4 text-xs font-semibold text-ink-soft/80">
            Free forever · No code · Live in 2 minutes
          </p>
        </Reveal>

        {/* mobile card cluster */}
        <div className="relative mt-12 flex items-center justify-center lg:hidden">
          <div className="-mr-10 -rotate-6 animate-float"><PolaroidCard /></div>
          <div className="z-10 animate-float" style={{ animationDelay: "0.8s" }}><ProfileCard /></div>
          <div className="-ml-10 hidden rotate-3 animate-float sm:block" style={{ animationDelay: "1.4s" }}><MusicCard /></div>
        </div>
      </div>

      {/* roles marquee */}
      <Marquee className="mt-14 opacity-80" duration={30}>
        {roles.map((r) => (
          <span key={r} className="mx-5 flex items-center gap-10 font-display text-xl font-bold text-ink/60">
            {r} <span className="text-coral" aria-hidden>✳</span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}
