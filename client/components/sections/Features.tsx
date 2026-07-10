import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Mark from "@/components/ui/Mark";
import { SOCIALS } from "@/components/ui/BrandIcons";
import { gifs, photos } from "@/lib/assets";
import type { ReactNode } from "react";

function Card({
  className = "",
  children,
  delay = 0,
  rotate = 0,
}: {
  className?: string;
  children: ReactNode;
  delay?: number;
  rotate?: number;
}) {
  return (
    <Reveal
      variant="pop"
      delay={delay}
      rotate={rotate}
      className={`group relative overflow-hidden rounded-[2rem] bg-white p-6 shadow-card transition-all duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:shadow-soft ${className}`}
    >
      {children}
    </Reveal>
  );
}

function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`font-display text-xl font-bold leading-tight ${className}`}>{children}</p>
  );
}

export default function Features() {
  return (
    <section id="features" className="bg-forest px-6 py-20 sm:py-28">
      <SectionHeading
        tone="dark"
        title={<>Everything you make.<br />In one <Mark bg="bg-sun shadow-sun/50" text="text-ink">playful</Mark> grid.</>}
        sub="Mix and match blocks until the page feels like yours."
      />

      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-6">
        {/* video — hero card */}
        <Card className="sm:col-span-2 md:col-span-4" rotate={-1}>
          <div className="relative aspect-[16/8] overflow-hidden rounded-3xl">
            <img
              src={gifs.letCook}
              alt="Video block preview"
              className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute left-4 top-4 rounded-full glass px-3 py-1 text-xs font-bold">Video</span>
            <span className="absolute bottom-4 right-4 grid size-12 place-items-center rounded-full bg-white/95 shadow-card transition-transform duration-500 group-hover:scale-110">
              ▶
            </span>
          </div>
          <div className="mt-5 flex items-end justify-between gap-4">
            <div>
              <Label className="font-sans">Videos that autoplay beautifully</Label>
              <p className="mt-1 text-sm text-ink-soft font-sans">YouTube, TikTok, Vimeo, uploads.</p>
            </div>
            <span className="hidden rounded-full bg-coral/10 px-3 py-1.5 text-xs font-bold text-coral sm:block">
              most loved
            </span>
          </div>
        </Card>

        {/* music */}
        <Card className="md:col-span-2" delay={80} rotate={1.5}>
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-lilac/15 px-3 py-1 text-xs font-bold text-lilac">Music</span>
            <div className="flex h-5 items-end gap-[3px]" aria-hidden>
              {[0, 0.15, 0.3, 0.45, 0.2].map((d, i) => (
                <span
                  key={i}
                  className="w-1 origin-bottom rounded-full bg-lilac animate-eq"
                  style={{ height: "100%", animationDelay: `${d}s` }}
                />
              ))}
            </div>
          </div>
          <div className="mt-6 flex items-center gap-4">
            <img
              src={gifs.loop}
              alt="Track artwork"
              className="size-16 rounded-2xl object-cover transition-transform duration-700 group-hover:rotate-6"
            />
            <div>
              <p className="text-sm font-bold">sunday tape #4</p>
              <p className="text-xs text-ink-soft">2:14 / 3:38</p>
            </div>
          </div>
          <Label className="mt-6 font-sans">Your sound, streaming inline</Label>
        </Card>

        {/* gallery — fanned photos */}
        <Card className="md:col-span-2" delay={0} rotate={-1.5}>
          <span className="rounded-full bg-sun/25 px-3 py-1 text-xs font-bold text-ink">Gallery</span>
          <div className="relative mx-auto mt-6 h-40 w-36">
            {[photos.outside, photos.landscape, photos.coffee].map((src, i) => (
              <img
                key={src}
                src={src}
                alt=""
                className={`absolute inset-0 size-full rounded-2xl border-4 border-white object-cover shadow-card transition-transform duration-500 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] ${
                  i === 0
                    ? "-rotate-8 group-hover:-rotate-12 group-hover:-translate-x-6"
                    : i === 1
                      ? "rotate-6 group-hover:rotate-12 group-hover:translate-x-6"
                      : "group-hover:-translate-y-3"
                }`}
              />
            ))}
          </div>
          <Label className="mt-6">Photo walls that fan out</Label>
        </Card>

        {/* portfolio */}
        <Card className="md:col-span-2" delay={80} rotate={1}>
          <span className="rounded-full bg-sky/15 px-3 py-1 text-xs font-bold text-sky">Portfolio</span>
          <div className="mt-6 space-y-2.5">
            {["Kilima rebrand", "Wavely app", "Poster series"].map((p, i) => (
              <div
                key={p}
                className="flex items-center justify-between rounded-xl bg-cream-2/70 px-4 py-3 text-sm font-semibold transition-transform duration-300 group-hover:translate-x-1"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                {p} <span aria-hidden>↗</span>
              </div>
            ))}
          </div>
          <Label className="mt-6">Case studies, stacked</Label>
        </Card>

        {/* booking */}
        <Card className="md:col-span-2" delay={160} rotate={-1}>
          <span className="rounded-full bg-mint/20 px-3 py-1 text-xs font-bold text-ink">Booking</span>
          <div className="mt-6 grid grid-cols-5 gap-1.5">
            {Array.from({ length: 10 }, (_, i) => (
              <span
                key={i}
                className={`grid aspect-square place-items-center rounded-lg text-[11px] font-bold transition-colors duration-300 ${
                  i === 6
                    ? "bg-ink text-cream"
                    : "bg-cream-2/80 group-hover:bg-mint/25"
                }`}
                style={{ transitionDelay: `${i * 30}ms` }}
              >
                {i + 12}
              </span>
            ))}
          </div>
          <Label className="mt-6">Paid sessions, zero emails</Label>
        </Card>

        {/* socials — orbit */}
        <Card className="md:col-span-2" delay={0} rotate={1.5}>
          <span className="rounded-full bg-coral/10 px-3 py-1 text-xs font-bold text-coral">Socials</span>
          <div className="relative mx-auto mt-4 grid size-40 place-items-center">
            <img src={photos.portrait} alt="" className="size-14 rounded-full object-cover ring-4 ring-white shadow-card" />
            <div className="absolute inset-0 animate-orbit">
              {SOCIALS.map((s, i) => {
                const angle = (-90 + i * (360 / SOCIALS.length)) * (Math.PI / 180);
                const left = 80 + 65 * Math.cos(angle);
                const top = 80 + 65 * Math.sin(angle);
                return (
                  <span
                    key={s.name}
                    className="absolute"
                    style={{ left, top, transform: "translate(-50%,-50%)" }}
                  >
                    <span
                      className="grid size-9 place-items-center rounded-full text-white shadow-card animate-orbit-rev"
                      style={s.style}
                      aria-label={s.name}
                    >
                      <s.Icon className={`size-[18px] ${s.iconClass ?? ""}`} />
                    </span>
                  </span>
                );
              })}
            </div>
          </div>
          <Label className="mt-4">All your handles, in orbit</Label>
        </Card>

        {/* products */}
        <Card className="md:col-span-2" delay={80} rotate={-1.5}>
          <span className="rounded-full bg-sun/25 px-3 py-1 text-xs font-bold">Products</span>
          <div className="relative mt-6 overflow-hidden rounded-2xl">
            <img src={photos.coffee} alt="Product preview" className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute right-3 top-3 rounded-full bg-sun px-3 py-1 text-xs font-extrabold shadow-card animate-bounce-soft">
              $29
            </span>
          </div>
          <Label className="mt-5">Sell presets, prints, anything</Label>
        </Card>

        {/* resume */}
        <Card className="md:col-span-2" delay={160} rotate={1}>
          <span className="rounded-full bg-ink/5 px-3 py-1 text-xs font-bold">Resume</span>
          <div className="mt-6 space-y-2 rounded-2xl bg-cream-2/70 p-4">
            <div className="h-2 w-3/4 rounded-full bg-ink/15" />
            <div className="h-2 w-full rounded-full bg-ink/10" />
            <div className="h-2 w-5/6 rounded-full bg-ink/10" />
            <div className="h-2 w-1/2 rounded-full bg-ink/10 transition-all duration-500 group-hover:w-4/5 group-hover:bg-mint/40" />
          </div>
          <div className="mt-5 flex items-center justify-between">
            <Label>A CV people actually read</Label>
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-sm text-cream transition-transform duration-300 group-hover:translate-y-0.5">
              ↓
            </span>
          </div>
        </Card>

        {/* contact bar */}
        <Card className="sm:col-span-2 md:col-span-6" delay={100}>
          <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
            <div className="flex items-center gap-4">
              <img src={gifs.collaborate} alt="" className="size-16 rounded-2xl object-cover" />
              <div>
                <Label>…and contact, always one tap away</Label>
                <p className="mt-1 text-sm text-ink-soft">Email, DMs, WhatsApp — you choose the door.</p>
              </div>
            </div>
            <span className="relative inline-flex">
              <span className="absolute inset-0 animate-ping rounded-full bg-coral/30 [animation-duration:2.4s]" />
              <span className="relative rounded-full bg-coral px-6 py-3 text-sm font-bold text-white">
                Say hello 👋
              </span>
            </span>
          </div>
        </Card>
      </div>
    </section>
  );
}
