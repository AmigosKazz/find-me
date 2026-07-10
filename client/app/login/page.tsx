import type { Metadata } from "next";
import AuthShell from "@/components/auth/AuthShell";
import AuthForm from "@/components/auth/AuthForm";
import Mark from "@/components/ui/Mark";
import { ParallaxPanel, Layer } from "@/components/auth/Parallax";

export const metadata: Metadata = {
  title: "Log in · find-me",
};

const GIRL = "/image/login-register/malagasy%20girl%20sell%20product.png";

function SocialDot({ bg, children }: { bg: string; children: React.ReactNode }) {
  return (
    <span className={`grid size-11 place-items-center rounded-full text-white shadow-pop ${bg}`}>
      {children}
    </span>
  );
}

function LoginPanel() {
  return (
    <ParallaxPanel className="bg-royal">
      {/* backdrop shapes */}
      <div aria-hidden className="absolute inset-0">
        <div className="absolute -left-16 top-10 size-72 rounded-full bg-sky/40 blur-2xl animate-blob" />
        <div className="absolute bottom-0 right-0 size-80 rounded-[40%] bg-sun/30 blur-2xl animate-blob" style={{ animationDelay: "-6s" }} />
      </div>

      {/* the lime color block behind the subject */}
      <Layer depth={10} className="left-[8%] top-[10%]">
        <div className="h-[26rem] w-[19rem] -rotate-3 rounded-[2rem] bg-mint/90" />
      </Layer>

      {/* subject photo, full-bleed bottom-anchored */}
      <img
        src={GIRL}
        alt="Creator recording a product review"
        className="absolute bottom-0 left-1/2 h-[92%] -translate-x-1/2 object-contain drop-shadow-2xl"
      />

      {/* floating social stack */}
      <Layer depth={40} float="animate-float" delay={0.2} className="right-[8%] top-[9%]">
        <div className="flex flex-col gap-3">
          <SocialDot bg="bg-coral"><InstaIcon /></SocialDot>
          <SocialDot bg="bg-[#ff0000]"><PlayIcon /></SocialDot>
          <SocialDot bg="bg-mint"><WaveIcon /></SocialDot>
        </div>
      </Layer>

      {/* product price tag */}
      <Layer depth={58} float="animate-float-rot" delay={0.7} className="bottom-[18%] right-[10%]">
        <div className="w-40 rotate-3 rounded-2xl bg-white p-3 shadow-pop">
          <div className="grid aspect-square place-items-center rounded-xl bg-cream-2 text-3xl">🍯</div>
          <div className="mt-2 flex items-center justify-between px-0.5">
            <span className="text-xs font-semibold text-ink-soft">Wild honey</span>
            <span className="font-display text-sm font-bold">$36</span>
          </div>
        </div>
      </Layer>

      {/* live viewers pill */}
      <Layer depth={30} float="animate-float" delay={1.2} className="left-[7%] top-[16%]">
        <div className="flex items-center gap-2 rounded-full glass px-3.5 py-2 shadow-soft">
          <span className="size-2 animate-pulse rounded-full bg-coral" />
          <span className="text-xs font-bold text-ink">1.2k watching</span>
        </div>
      </Layer>

      {/* headline */}
      <Layer depth={16} className="bottom-8 left-8 right-8">
        <p className="max-w-sm font-display text-2xl font-bold leading-tight text-white drop-shadow">
          One link for your shop, your reels, your whole world.
        </p>
      </Layer>
    </ParallaxPanel>
  );
}

function InstaIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function PlayIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}
function WaveIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
      <path d="M4 12h2m3 0v0m0-4v8m4-12v16m4-11v6m3-3h2" />
    </svg>
  );
}

export default function LoginPage() {
  return (
    <AuthShell
      alt={{ text: "New to find-me?", label: "Create account", href: "/register" }}
      panel={<LoginPanel />}
    >
      <div className="mb-8">
        <h1 className="font-hero text-[clamp(2.4rem,5vw,3.4rem)] font-normal leading-[1.02] tracking-tight">
          Welcome <Mark>back</Mark>.
        </h1>
        <p className="mt-3 text-base text-ink-soft">Log in to your corner of the internet.</p>
      </div>
      <AuthForm mode="login" />
    </AuthShell>
  );
}
