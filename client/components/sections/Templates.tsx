import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { gifs, photos } from "@/lib/assets";
import type { ReactNode } from "react";

type Template = {
  name: string;
  vibe: string;
  shell: string;
  rotate: number;
  body: ReactNode;
};

const bar = (w: string, c = "bg-white/25") => <div className={`h-1.5 rounded-full ${w} ${c}`} />;

const templates: Template[] = [
  {
    name: "Developer",
    vibe: "dark & mono",
    shell: "bg-ink text-cream",
    rotate: -2,
    body: (
      <div className="space-y-2 font-mono text-[10px] leading-relaxed text-mint">
        <p>~ whoami</p>
        <p className="text-cream/80">sam · systems eng</p>
        <p>~ ls projects/</p>
        <p className="text-cream/80">cli-kit  orbit-db  µserve</p>
        <p className="animate-pulse">▍</p>
      </div>
    ),
  },
  {
    name: "Designer",
    vibe: "soft & pastel",
    shell: "bg-white",
    rotate: 1.5,
    body: (
      <div className="space-y-3">
        <div className="flex gap-2">
          <span className="size-8 rounded-full bg-lilac/70" />
          <span className="size-8 rounded-lg bg-sun/70" />
          <span className="size-8 rounded-full bg-mint/60" />
        </div>
        {bar("w-4/5", "bg-ink/10")}
        {bar("w-3/5", "bg-ink/10")}
        <div className="h-14 rounded-xl bg-cream-2" />
      </div>
    ),
  },
  {
    name: "Creator",
    vibe: "loud & bold",
    shell: "bg-gradient-to-br from-coral to-rose text-white",
    rotate: -1,
    body: (
      <div className="space-y-3">
        <p className="font-display text-lg font-extrabold leading-none">NEW DROP EVERY FRIDAY 🔥</p>
        <div className="overflow-hidden rounded-xl">
          <img src={gifs.holdUp} alt="" className="aspect-video w-full object-cover" />
        </div>
        {bar("w-2/3")}
      </div>
    ),
  },
  {
    name: "Photographer",
    vibe: "image-first",
    shell: "bg-ink text-white",
    rotate: 2,
    body: (
      <div className="relative -m-4 mt-0 h-full min-h-36 overflow-hidden rounded-b-[1.4rem]">
        <img src={photos.landscape} alt="" className="absolute inset-0 size-full object-cover" />
        <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-ink">
          35mm · series 04
        </span>
      </div>
    ),
  },
  {
    name: "Freelancer",
    vibe: "clean & sharp",
    shell: "bg-white",
    rotate: 1,
    body: (
      <div className="space-y-3">
        <span className="inline-block rounded-full bg-mint/20 px-2.5 py-1 text-[10px] font-bold text-ink">
          ● available for work
        </span>
        {bar("w-full", "bg-ink/10")}
        {bar("w-4/5", "bg-ink/10")}
        <div className="rounded-xl bg-sky/15 p-3 text-[11px] font-bold text-sky">Book a call →</div>
      </div>
    ),
  },
  {
    name: "Business",
    vibe: "calm & credible",
    shell: "bg-[#1e2a4a] text-white",
    rotate: -1.5,
    body: (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-lg bg-sun font-display text-xs font-extrabold text-ink">K</span>
          <div className="flex-1 space-y-1.5">{bar("w-2/3")}{bar("w-1/2")}</div>
        </div>
        <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] font-bold">
          <span className="rounded-lg bg-white/10 py-2">12y</span>
          <span className="rounded-lg bg-white/10 py-2">240+</span>
          <span className="rounded-lg bg-white/10 py-2">4.9★</span>
        </div>
      </div>
    ),
  },
  {
    name: "Coach",
    vibe: "warm & human",
    shell: "bg-sun/80",
    rotate: 2,
    body: (
      <div className="space-y-3">
        <img src={photos.portrait} alt="" className="size-12 rounded-full object-cover ring-2 ring-white" />
        <p className="font-display text-sm font-bold leading-snug">Let&apos;s unlock your next chapter 🌱</p>
        <div className="rounded-full bg-ink px-3 py-2 text-center text-[11px] font-bold text-cream">
          Free intro session
        </div>
      </div>
    ),
  },
  {
    name: "Video Editor",
    vibe: "cut & rhythm",
    shell: "bg-[#171423] text-white",
    rotate: -2,
    body: (
      <div className="space-y-3">
        <div className="overflow-hidden rounded-lg">
          <img src={gifs.cook} alt="" className="aspect-video w-full object-cover" />
        </div>
        <div className="space-y-1.5">
          <div className="flex gap-1">
            <span className="h-2 flex-[3] rounded-sm bg-coral/80" />
            <span className="h-2 flex-[2] rounded-sm bg-sky/80" />
            <span className="h-2 flex-[4] rounded-sm bg-mint/80" />
          </div>
          <div className="flex gap-1">
            <span className="h-2 flex-[2] rounded-sm bg-lilac/80" />
            <span className="h-2 flex-[5] rounded-sm bg-sun/80" />
          </div>
        </div>
      </div>
    ),
  },
];

export default function Templates() {
  return (
    <section id="templates" className="relative overflow-hidden px-6 py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[-10%] top-0 size-[28rem] rounded-full bg-lilac/20 blur-3xl animate-blob" />
        <div className="absolute bottom-[-10%] left-[-8%] size-[26rem] rounded-full bg-sun/25 blur-3xl animate-blob" style={{ animationDelay: "-9s" }} />
      </div>

      <SectionHeading
        eyebrow="Start from a vibe"
        title={<>Pick a personality.<br />Make it <span className="grad-text">yours.</span></>}
        sub="Eight starting points, each with its own attitude. Every pixel is editable."
      />

      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {templates.map((t, i) => (
          <Reveal key={t.name} variant="pop" delay={(i % 4) * 90} rotate={t.rotate}>
            <article
              className="group relative flex aspect-[3/4] flex-col rounded-[1.8rem] p-4 shadow-card transition-all duration-500 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-3 hover:rotate-0 hover:shadow-pop"
              style={{ rotate: `${t.rotate}deg` }}
            >
              <div className={`absolute inset-0 rounded-[1.8rem] ${t.shell}`} />
              <div className="relative flex h-full flex-col">
                <div className="mb-3 flex gap-1.5 opacity-50">
                  <span className="size-2 rounded-full bg-current" />
                  <span className="size-2 rounded-full bg-current" />
                  <span className="size-2 rounded-full bg-current" />
                </div>
                <div className="flex-1">{t.body}</div>
              </div>
              <span className="pointer-events-none absolute inset-x-4 bottom-4 translate-y-3 rounded-full glass py-2.5 text-center text-xs font-bold text-ink opacity-0 shadow-card transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                Use this template →
              </span>
            </article>
            <div className="mt-3 flex items-baseline justify-between px-1">
              <p className="font-display text-base font-bold">{t.name}</p>
              <p className="text-xs font-semibold text-ink-soft">{t.vibe}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
