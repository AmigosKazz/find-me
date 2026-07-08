import Magnetic from "@/components/ui/Magnetic";
import Reveal from "@/components/ui/Reveal";

export default function FinalCta() {
  return (
    <section id="cta" className="px-6 pb-28 pt-10">
      <Reveal variant="scale">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[3rem] bg-ink px-6 py-24 text-center text-cream shadow-pop sm:py-32">
          {/* animated gradient blobs */}
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -left-20 -top-24 size-96 rounded-full bg-coral/50 blur-3xl animate-blob" />
            <div className="absolute -bottom-32 left-1/3 size-[28rem] rounded-full bg-lilac/40 blur-3xl animate-blob" style={{ animationDelay: "-6s" }} />
            <div className="absolute -right-24 top-0 size-96 rounded-full bg-sky/40 blur-3xl animate-blob" style={{ animationDelay: "-12s" }} />
          </div>

          {/* floating shapes */}
          <span aria-hidden className="absolute left-[8%] top-[18%] text-4xl animate-float">✳</span>
          <span aria-hidden className="absolute right-[10%] top-[24%] text-3xl animate-float-rot" style={{ animationDelay: "1s" }}>🌀</span>
          <span aria-hidden className="absolute bottom-[20%] left-[16%] text-3xl animate-float-rot" style={{ animationDelay: "2s" }}>⭐</span>
          <span aria-hidden className="absolute bottom-[16%] right-[14%] text-4xl animate-float" style={{ animationDelay: "0.5s" }}>🫧</span>

          <div className="relative">
            <Reveal delay={100}>
              <h2 className="mx-auto max-w-3xl font-display text-[clamp(2.5rem,7vw,5.5rem)] font-extrabold leading-[0.98] tracking-tight text-balance">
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
                    href="#top"
                    className="inline-flex items-center gap-3 rounded-full bg-cream px-9 py-4.5 font-display text-lg font-bold text-ink transition-transform duration-300 hover:scale-105 active:scale-95"
                  >
                    Claim your Find-Me
                    <span className="grid size-8 place-items-center rounded-full bg-coral text-sm text-white" aria-hidden>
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
