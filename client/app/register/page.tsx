import type { Metadata } from "next";
import AuthShell from "@/components/auth/AuthShell";
import AuthForm from "@/components/auth/AuthForm";
import Mark from "@/components/ui/Mark";
import { ParallaxPanel, Layer } from "@/components/auth/Parallax";

export const metadata: Metadata = {
  title: "Create your page · find-me",
};

const MAN = "/image/login-register/men%20malagasy%20fun.png";

function RegisterPanel() {
  return (
    <ParallaxPanel className="bg-sun">
      <div aria-hidden className="absolute inset-0">
        <div className="absolute -right-20 top-0 size-80 rounded-full bg-coral/30 blur-2xl animate-blob" />
        <div className="absolute -left-10 bottom-0 size-72 rounded-[45%] bg-royal/30 blur-2xl animate-blob" style={{ animationDelay: "-8s" }} />
      </div>

      {/* dotted texture */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: "radial-gradient(currentColor 1.4px, transparent 1.4px)",
          backgroundSize: "22px 22px",
          color: "#23203a",
        }}
      />

      {/* subject inside a tilted preview frame */}
      <Layer depth={22} float="animate-float" className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <figure className="w-[20rem] rotate-2 overflow-hidden rounded-[2rem] bg-white p-2.5 shadow-pop">
          <img
            src={MAN}
            alt="Creator standing among floating content from their page"
            className="w-full rounded-[1.5rem] object-cover"
          />
        </figure>
      </Layer>

      {/* profile chip */}
      <Layer depth={46} float="animate-float-rot" delay={0.4} className="left-[6%] top-[14%]">
        <div className="flex items-center gap-2.5 rounded-2xl glass p-2.5 pr-4 shadow-soft">
          <span className="grid size-9 place-items-center rounded-full bg-coral text-sm font-bold text-white">A</span>
          <div>
            <p className="text-xs font-bold leading-tight text-ink">/andry</p>
            <p className="text-[11px] text-ink-soft">Shape Shifters</p>
          </div>
        </div>
      </Layer>

      {/* stat card */}
      <Layer depth={54} float="animate-float" delay={0.9} className="right-[7%] top-[12%]">
        <div className="w-36 rounded-2xl bg-ink p-3.5 text-cream shadow-pop">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-cream/60">This week</p>
          <p className="mt-0.5 font-display text-2xl font-bold">+2.4k</p>
          <p className="text-[11px] text-cream/70">page visits</p>
        </div>
      </Layer>

      {/* link buttons stack */}
      <Layer depth={36} float="animate-float-rot" delay={1.3} className="bottom-[12%] right-[6%]">
        <div className="flex w-44 flex-col gap-2">
          {["Slow flow", "Online courses", "Wellness retreats"].map((t, i) => (
            <span
              key={t}
              className="flex items-center justify-between rounded-full bg-white px-4 py-2.5 text-xs font-bold text-ink shadow-card"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              {t}
              <span aria-hidden className="text-ink-soft">↗</span>
            </span>
          ))}
        </div>
      </Layer>

      {/* social pills */}
      <Layer depth={62} float="animate-float" delay={0.6} className="bottom-[16%] left-[7%]">
        <div className="flex gap-2">
          {["𝕏", "▶", "♪"].map((s) => (
            <span key={s} className="grid size-10 place-items-center rounded-full bg-ink text-sm text-cream shadow-pop">
              {s}
            </span>
          ))}
        </div>
      </Layer>

      <Layer depth={14} className="bottom-8 left-8 right-8">
        <p className="max-w-sm font-display text-2xl font-bold leading-tight text-ink drop-shadow-sm">
          Every side of you — designed, not decorated.
        </p>
      </Layer>
    </ParallaxPanel>
  );
}

export default function RegisterPage() {
  return (
    <AuthShell
      alt={{ text: "Already have a page?", label: "Log in", href: "/login" }}
      panel={<RegisterPanel />}
    >
      <div className="mb-8">
        <h1 className="font-hero text-[clamp(2.4rem,5vw,3.4rem)] font-normal leading-[1.02] tracking-tight">
          Claim your <Mark bg="bg-coral shadow-coral/60">link</Mark>.
        </h1>
        <p className="mt-3 text-base text-ink-soft">Free forever. Live in 2 minutes.</p>
      </div>
      <AuthForm mode="register" />
    </AuthShell>
  );
}
