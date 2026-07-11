import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import FinalCta from "@/components/sections/FinalCta";
import Reveal from "@/components/ui/Reveal";
import Mark from "@/components/ui/Mark";

export const metadata: Metadata = {
  title: "About Find-Me — Why I built this",
  description:
    "The story behind Find-Me: born from a layoff, built for fun and learning, and now on a mission to solve a real problem — one link at a time.",
};

const story = [
  "It started with a setback. One day I had a job, the next I didn't — I'd been laid off. Instead of waiting around for the next thing to come along, I decided to make something of my own.",
  "So I started building, honestly, just for fun. There was no grand plan and no business model. I only wanted to learn, keep my hands busy, and enjoy the feeling of making something out of nothing.",
  "But somewhere along the way, it clicked. I realized this little side project was actually solving a real problem — the kind of problem people around me run into every day. That's why I never stopped, and why I keep improving Find-Me, one small detail at a time.",
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative flex min-h-svh flex-col justify-center overflow-hidden bg-cream px-6 pt-36 pb-24 sm:pt-40 sm:pb-32">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 top-24 -z-10 size-96 rounded-full bg-sun/25 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -left-24 bottom-0 -z-10 size-80 rounded-full bg-primary/15 blur-3xl"
          />
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div className="flex flex-col items-start text-left">
              <Reveal delay={120}>
                <h1 className="mt-7 font-hero text-[clamp(2.75rem,7vw,5.5rem)] font-normal leading-[0.98] tracking-tight text-balance [font-synthesis:none]">
                  A little app born from a big <Mark>setback</Mark>.
                </h1>
              </Reveal>
              <Reveal delay={240}>
                <p className="mt-6 max-w-lg text-lg text-ink-soft sm:text-xl">
                  Find-Me started as a way to have fun and learn after losing my job. Then I noticed it was solving something real — so I never stopped.
                </p>
              </Reveal>
            </div>

            <Reveal variant="scale" delay={160}>
              <div className="relative">
                <div className="rounded-[2rem] bg-white/70 p-3 shadow-pop ring-1 ring-ink/5 backdrop-blur-sm">
                  <img
                    src="/image/about/about-image.png"
                    alt="A collage of Find-Me creator pages and brand identity"
                    className="w-full rounded-[1.4rem] object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Story — plain text */}
        <section className="bg-cream px-6 pt-10 pb-20 sm:pt-16 sm:pb-28">
          <div className="mx-auto max-w-2xl">
            <Reveal>
              <h2 className="font-title text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
                How it <Mark bg="bg-coral shadow-coral/50">happened</Mark>.
              </h2>
            </Reveal>

            <div className="mt-10 flex flex-col gap-6">
              {story.map((p, i) => (
                <Reveal key={i} delay={i * 100}>
                  <p className="text-lg leading-relaxed text-ink-soft sm:text-xl">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Founder note */}
        <section className="bg-cream px-6 pb-20 sm:pb-28">
          <Reveal variant="scale">
            <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] bg-ink px-7 py-14 text-cream shadow-pop sm:rounded-[2.5rem] sm:px-14 sm:py-16">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-primary/30 blur-3xl"
              />
              <div className="relative flex flex-col items-center gap-8 text-center sm:flex-row sm:items-start sm:gap-10 sm:text-left">
                <img
                  src="/image/about/kazz.jpg"
                  alt="Kaznarah A."
                  className="size-24 shrink-0 rounded-full object-cover shadow-soft ring-4 ring-cream/15"
                />
                <div>
                  <p className="text-2xl font-medium leading-snug text-cream sm:text-[1.7rem]">
                    “Digital here isn't like the world outside — but I truly believe this app can solve real problems for real people around me.”
                  </p>
                  <div className="mt-6 flex flex-col items-center gap-1 sm:items-start">
                    <p className="font-title text-lg font-semibold text-cream">Kaznarah A. Ph</p>
                    <p className="text-sm text-cream/60">Founder &amp; builder · Madagascar 🇲🇬</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <FinalCta />
      <Footer />
    </>
  );
}
