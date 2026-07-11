import Magnetic from "@/components/ui/Magnetic";
import Reveal from "@/components/ui/Reveal";

export default function FinalCta() {
  return (
    <section id="cta" className="px-6 pb-20 pt-10 sm:pb-28">
      <Reveal variant="scale">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-ink px-6 py-20 text-center text-cream shadow-pop sm:rounded-[3rem] sm:py-32">
          <div className="relative">
            <Reveal delay={100}>
              <h2 className="mx-auto max-w-3xl font-title text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[0.98] tracking-tight text-balance">
                The internet deserves the real you.
              </h2>
            </Reveal>
            <Reveal delay={220}>
              <p className="mx-auto mt-6 max-w-md text-lg text-cream/70">
                Your page is one click away. Make it unforgettable.
              </p>
            </Reveal>
            <Reveal delay={340}>
              <div className="mt-10">
                <Magnetic strength={0.4}>
                  <a
                    href="/#top"
                    className="inline-flex items-center gap-3 rounded-full bg-cream px-9 py-4.5 font-display text-lg font-bold text-ink transition-transform duration-300 hover:scale-105 active:scale-95"
                  >
                    Claim your Find-Me
                    <span className="grid size-8 place-items-center rounded-full bg-ink text-sm text-white" aria-hidden>
                      →
                    </span>
                  </a>
                </Magnetic>
              </div>
            </Reveal>
            <Reveal delay={440}>
              <p className="mt-6 text-xs font-semibold text-cream/50">No credit card. No code. No excuses.</p>
            </Reveal>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
