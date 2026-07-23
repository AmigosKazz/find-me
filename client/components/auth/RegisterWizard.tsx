"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type ClipboardEvent, type KeyboardEvent } from "react";
import Magnetic from "@/components/ui/Magnetic";
import Mark from "@/components/ui/Mark";
import PasswordField from "@/components/auth/PasswordField";
import SocialButtons from "@/components/auth/SocialButtons";
import { api, ApiError } from "@/lib/api";
import { setToken } from "@/lib/auth";
import { TEMPLATES, type ProfileType } from "@/lib/templates";

const field =
  "peer h-14 w-full rounded-2xl border border-ink/12 bg-white/70 px-4 pt-4 text-sm font-medium outline-none transition-all duration-200 placeholder:text-transparent focus:border-ink focus:bg-white focus:ring-4 focus:ring-ink/5";
const floatLabel =
  "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium text-ink-soft transition-all duration-200 peer-focus:top-3 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:text-ink peer-[:not(:placeholder-shown)]:top-3 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-semibold";
const primaryBtn =
  "group flex h-14 w-full items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-cream transition-all duration-300 enabled:hover:scale-[1.02] enabled:hover:shadow-pop enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-40";

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const usernameOk = (v: string) => /^[a-z0-9._-]{3,30}$/.test(v);
const passwordOk = (v: string) => v.length >= 8;

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mb-6 -ml-1 inline-flex items-center gap-1 text-sm font-semibold text-ink transition-colors hover:text-coral"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="m15 18-6-6 6-6" />
      </svg>
      Back
    </button>
  );
}

export default function RegisterWizard() {
  const router = useRouter();
  const [step, setStep] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [profileType, setProfileType] = useState<ProfileType>("classic");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState<string[]>(Array(6).fill(""));
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [resendMsg, setResendMsg] = useState<string | null>(null);
  const boxes = useRef<(HTMLInputElement | null)[]>([]);

  const codeFull = code.every((d) => d !== "");
  const codeString = code.join("");

  const onCodeChange = (i: number, raw: string) => {
    const d = raw.replace(/\D/g, "").slice(-1);
    setCode((prev) => {
      const next = [...prev];
      next[i] = d;
      return next;
    });
    if (d && i < 5) boxes.current[i + 1]?.focus();
  };

  const onCodeKey = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !code[i] && i > 0) {
      boxes.current[i - 1]?.focus();
    }
  };

  const onCodePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const digits = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6).split("");
    if (!digits.length) return;
    const next = Array(6).fill("");
    digits.forEach((d, idx) => (next[idx] = d));
    setCode(next);
    boxes.current[Math.min(digits.length, 5)]?.focus();
  };

  async function onPasswordSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!passwordOk(password)) return;
    setError(null);
    setSubmitting(true);
    try {
      await api.register({ email, username, password, profileType });
      setStep(4);
    } catch (err) {
      setError(err instanceof ApiError ? err.body.message || "Registration failed" : "Network error");
    } finally {
      setSubmitting(false);
    }
  }

  async function onVerifySubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!codeFull) return;
    setError(null);
    setSubmitting(true);
    try {
      const res = await api.verifyEmail({ email, code: codeString });
      if (res.token) setToken(res.token);
      router.push("/admin");
    } catch (err) {
      setError(err instanceof ApiError ? err.body.message || "Verification failed" : "Network error");
    } finally {
      setSubmitting(false);
    }
  }

  async function onResend() {
    setError(null);
    setResendMsg(null);
    try {
      await api.resendVerification({ email });
      setResendMsg("New code sent — check your inbox.");
      setCode(Array(6).fill(""));
      boxes.current[0]?.focus();
    } catch (err) {
      setError(err instanceof ApiError ? err.body.message || "Could not resend code" : "Network error");
    }
  }

  /* STEP 1 — email */
  if (step === 0) {
    return (
      <div>
        <div className="mb-8">
          <h1 className="font-hero text-[clamp(2.4rem,5vw,3.4rem)] font-normal leading-[1.02] tracking-tight">
            Claim your <Mark bg="bg-coral shadow-coral/60">link</Mark>.
          </h1>
          <p className="mt-3 text-base text-ink-soft">Free forever. Live in 2 minutes.</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (emailOk(email)) setStep(1);
          }}
          className="flex flex-col gap-3"
        >
          <div className="relative">
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={field}
            />
            <label htmlFor="email" className={floatLabel}>Email</label>
          </div>

          <Magnetic strength={0.2} className="mt-1 block w-full">
            <button type="submit" disabled={!emailOk(email)} className={primaryBtn}>
              Continue
              <span className="transition-transform duration-300 group-enabled:group-hover:translate-x-1" aria-hidden>→</span>
            </button>
          </Magnetic>

          <div className="my-1 flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-ink-soft/50">
            <span className="h-px flex-1 bg-ink/10" />
            or
            <span className="h-px flex-1 bg-ink/10" />
          </div>

          <SocialButtons />

          <p className="mt-2 text-center text-sm font-medium text-ink-soft sm:hidden">
            Already have a page?{" "}
            <Link href="/login" className="font-semibold text-ink underline decoration-coral decoration-2 underline-offset-4">
              Log in
            </Link>
          </p>
        </form>
      </div>
    );
  }

  /* STEP 2 — username */
  if (step === 1) {
    return (
      <div>
        <BackButton onClick={() => setStep(0)} />
        <div className="mb-8">
          <h1 className="font-hero text-[clamp(2.4rem,5vw,3.4rem)] font-normal leading-[1.02] tracking-tight">
            Choose your <Mark bg="bg-primary shadow-primary/60">username</Mark>.
          </h1>
          <p className="mt-3 text-base text-ink-soft">This is your public link — pick something memorable.</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (usernameOk(username)) setStep(2);
          }}
          className="flex flex-col gap-3"
        >
          <div className="flex h-14 items-center rounded-2xl border border-ink/12 bg-white/70 transition-all duration-200 focus-within:border-ink focus-within:bg-white focus-within:ring-4 focus-within:ring-ink/5">
            <span className="select-none pl-4 text-sm font-semibold text-ink-soft">find-me.io/</span>
            <input
              id="username"
              type="text"
              autoFocus
              autoComplete="off"
              spellCheck={false}
              placeholder="yourname"
              value={username}
              onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9._-]/g, ""))}
              className="h-full min-w-0 flex-1 rounded-r-2xl bg-transparent pr-4 text-sm font-semibold outline-none placeholder:text-ink-soft/40"
            />
          </div>

          <p className="px-1 text-xs leading-relaxed text-ink-soft">
            Try something similar to your social handles for easy recognition.
          </p>

          <Magnetic strength={0.2} className="mt-2 block w-full">
            <button type="submit" disabled={!usernameOk(username)} className={primaryBtn}>
              Continue
              <span className="transition-transform duration-300 group-enabled:group-hover:translate-x-1" aria-hidden>→</span>
            </button>
          </Magnetic>
        </form>
      </div>
    );
  }

  /* STEP 3 — category */
  if (step === 2) {
    return (
      <div>
        <BackButton onClick={() => setStep(1)} />
        <div className="mb-8">
          <h1 className="font-hero text-[clamp(2.4rem,5vw,3.4rem)] font-normal leading-[1.02] tracking-tight">
            What do you <Mark bg="bg-sun shadow-sun/60" text="text-ink">create</Mark>?
          </h1>
          <p className="mt-3 text-base text-ink-soft">
            We&apos;ll shape your page around it — you can change this anytime.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Page template">
          {TEMPLATES.map((tpl) => {
            const selected = profileType === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setProfileType(tpl.id)}
                className={`group flex items-center gap-3 rounded-2xl border-2 bg-white/70 p-3 text-left transition-all duration-200 ${
                  selected
                    ? "border-ink bg-white shadow-card"
                    : "border-ink/10 hover:border-ink/30 hover:bg-white"
                }`}
              >
                <span
                  className="grid size-10 shrink-0 place-items-center rounded-xl text-sm text-white/90 transition-transform duration-300 group-hover:-rotate-6"
                  style={{ background: tpl.swatch }}
                  aria-hidden
                >
                  {tpl.icon}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[13px] font-bold text-ink">{tpl.label}</span>
                  <span className="block truncate text-[11px] font-medium text-ink-soft">
                    {tpl.audience}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <Magnetic strength={0.2} className="mt-5 block w-full">
          <button type="button" onClick={() => setStep(3)} className={primaryBtn}>
            Continue
            <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>→</span>
          </button>
        </Magnetic>
      </div>
    );
  }

  /* STEP 4 — password */
  if (step === 3) {
    return (
      <div>
        <BackButton onClick={() => setStep(2)} />
        <div className="mb-8">
          <h1 className="font-hero text-[clamp(2.4rem,5vw,3.4rem)] font-normal leading-[1.02] tracking-tight">
            Secure your <Mark bg="bg-primary shadow-primary/60">page</Mark>.
          </h1>
          <p className="mt-3 text-base text-ink-soft">
            Pick a strong password — at least 8 characters.
          </p>
        </div>

        <form onSubmit={onPasswordSubmit} className="flex flex-col gap-3">
          <PasswordField
            id="password"
            label="Password"
            value={password}
            onChange={setPassword}
            autoComplete="new-password"
            autoFocus
          />

          {error && (
            <p role="alert" className="px-1 text-xs font-semibold text-coral">{error}</p>
          )}

          <Magnetic strength={0.2} className="mt-1 block w-full">
            <button type="submit" disabled={!passwordOk(password) || submitting} className={primaryBtn}>
              {submitting ? "Sending code…" : "Continue"}
              <span className="transition-transform duration-300 group-enabled:group-hover:translate-x-1" aria-hidden>→</span>
            </button>
          </Magnetic>

          <p className="px-1 text-xs leading-relaxed text-ink-soft">
            By creating an account you agree to our{" "}
            <a href="#" className="font-semibold text-ink underline underline-offset-2">Terms</a> and{" "}
            <a href="#" className="font-semibold text-ink underline underline-offset-2">Privacy Notice</a>.
          </p>
        </form>
      </div>
    );
  }

  /* STEP 5 — verify code */
  return (
    <div>
      <BackButton onClick={() => setStep(3)} />
      <div className="mb-8">
        <h1 className="font-hero text-[clamp(2.4rem,5vw,3.4rem)] font-normal leading-[1.02] tracking-tight">
          Check your <Mark bg="bg-mint shadow-mint/60" text="text-ink">inbox</Mark>.
        </h1>
        <p className="mt-3 text-base text-ink-soft">
          We sent a 6-digit code to <span className="font-semibold text-ink">{email}</span>.
          It expires in 15 minutes.
        </p>
      </div>

      <form onSubmit={onVerifySubmit} className="flex flex-col gap-4">
        <div className="flex justify-between gap-2">
          {code.map((d, i) => (
            <input
              key={i}
              ref={(el) => { boxes.current[i] = el; }}
              inputMode="numeric"
              maxLength={1}
              value={d}
              autoFocus={i === 0}
              onChange={(e) => onCodeChange(i, e.target.value)}
              onKeyDown={(e) => onCodeKey(i, e)}
              onPaste={onCodePaste}
              aria-label={`Digit ${i + 1}`}
              className="h-14 w-full rounded-2xl border border-ink/12 bg-white/70 text-center font-display text-xl font-bold outline-none transition-all duration-200 focus:border-ink focus:bg-white focus:ring-4 focus:ring-ink/5"
            />
          ))}
        </div>

        {error && (
          <p role="alert" className="px-1 text-xs font-semibold text-coral">{error}</p>
        )}
        {resendMsg && !error && (
          <p className="px-1 text-xs font-semibold text-ink-soft">{resendMsg}</p>
        )}

        <Magnetic strength={0.2} className="mt-1 block w-full">
          <button type="submit" disabled={!codeFull || submitting} className={primaryBtn}>
            {submitting ? "Verifying…" : "Submit"}
          </button>
        </Magnetic>

        <button
          type="button"
          onClick={onResend}
          className="mx-auto text-sm font-bold text-ink transition-colors hover:text-coral"
        >
          Resend code
        </button>
      </form>
    </div>
  );
}
