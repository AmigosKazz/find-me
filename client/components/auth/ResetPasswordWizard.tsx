"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type ClipboardEvent, type KeyboardEvent } from "react";
import Magnetic from "@/components/ui/Magnetic";
import Mark from "@/components/ui/Mark";
import PasswordField from "@/components/auth/PasswordField";
import { api, ApiError } from "@/lib/api";
import { setToken } from "@/lib/auth";

const field =
  "peer h-14 w-full rounded-2xl border border-ink/12 bg-white/70 px-4 pt-4 text-sm font-medium outline-none transition-all duration-200 placeholder:text-transparent focus:border-ink focus:bg-white focus:ring-4 focus:ring-ink/5";
const floatLabel =
  "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium text-ink-soft transition-all duration-200 peer-focus:top-3 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:text-ink peer-[:not(:placeholder-shown)]:top-3 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-semibold";
const primaryBtn =
  "group flex h-14 w-full items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-cream transition-all duration-300 enabled:hover:scale-[1.02] enabled:hover:shadow-pop enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-40";

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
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

export default function ResetPasswordWizard() {
  const router = useRouter();
  const [step, setStep] = useState<0 | 1>(0);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState<string[]>(Array(6).fill(""));
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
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

  async function onEmailSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!emailOk(email)) return;
    setError(null);
    setInfo(null);
    setSubmitting(true);
    try {
      await api.forgotPassword({ email });
      setInfo("If that email exists, we sent a 6-digit code.");
      setStep(1);
    } catch (err) {
      setError(err instanceof ApiError ? err.body.message || "Request failed" : "Network error");
    } finally {
      setSubmitting(false);
    }
  }

  async function onResetSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!codeFull || !passwordOk(newPassword)) return;
    setError(null);
    setSubmitting(true);
    try {
      const res = await api.resetPassword({ email, code: codeString, newPassword });
      if (res.token) setToken(res.token);
      router.push("/admin");
    } catch (err) {
      setError(err instanceof ApiError ? err.body.message || "Reset failed" : "Network error");
    } finally {
      setSubmitting(false);
    }
  }

  async function onResend() {
    setError(null);
    setInfo(null);
    try {
      await api.forgotPassword({ email });
      setInfo("New code sent — check your inbox.");
      setCode(Array(6).fill(""));
      boxes.current[0]?.focus();
    } catch (err) {
      setError(err instanceof ApiError ? err.body.message || "Could not resend code" : "Network error");
    }
  }

  if (step === 0) {
    return (
      <div>
        <div className="mb-8">
          <h1 className="font-hero text-[clamp(2.4rem,5vw,3.4rem)] font-normal leading-[1.02] tracking-tight">
            Forgot your <Mark bg="bg-coral shadow-coral/60">password</Mark>?
          </h1>
          <p className="mt-3 text-base text-ink-soft">
            Enter your email and we&apos;ll send you a 6-digit reset code.
          </p>
        </div>

        <form onSubmit={onEmailSubmit} className="flex flex-col gap-3">
          <div className="relative">
            <input
              id="email"
              type="email"
              autoComplete="email"
              autoFocus
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={field}
            />
            <label htmlFor="email" className={floatLabel}>Email</label>
          </div>

          {error && (
            <p role="alert" className="px-1 text-xs font-semibold text-coral">{error}</p>
          )}

          <Magnetic strength={0.2} className="mt-1 block w-full">
            <button type="submit" disabled={!emailOk(email) || submitting} className={primaryBtn}>
              {submitting ? "Sending…" : "Send reset code"}
              <span className="transition-transform duration-300 group-enabled:group-hover:translate-x-1" aria-hidden>→</span>
            </button>
          </Magnetic>

          <p className="mt-2 text-center text-sm font-medium text-ink-soft">
            Remembered it?{" "}
            <Link href="/login" className="font-semibold text-ink underline decoration-coral decoration-2 underline-offset-4">
              Log in
            </Link>
          </p>
        </form>
      </div>
    );
  }

  return (
    <div>
      <BackButton onClick={() => { setStep(0); setError(null); setInfo(null); }} />
      <div className="mb-8">
        <h1 className="font-hero text-[clamp(2.4rem,5vw,3.4rem)] font-normal leading-[1.02] tracking-tight">
          Set a new <Mark bg="bg-mint shadow-mint/60" text="text-ink">password</Mark>.
        </h1>
        <p className="mt-3 text-base text-ink-soft">
          We sent a code to <span className="font-semibold text-ink">{email}</span>.
          Enter it below with your new password.
        </p>
      </div>

      <form onSubmit={onResetSubmit} className="flex flex-col gap-4">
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

        <PasswordField
          id="newPassword"
          label="New password"
          value={newPassword}
          onChange={setNewPassword}
          autoComplete="new-password"
        />

        {error && (
          <p role="alert" className="px-1 text-xs font-semibold text-coral">{error}</p>
        )}
        {info && !error && (
          <p className="px-1 text-xs font-semibold text-ink-soft">{info}</p>
        )}

        <Magnetic strength={0.2} className="mt-1 block w-full">
          <button type="submit" disabled={!codeFull || !passwordOk(newPassword) || submitting} className={primaryBtn}>
            {submitting ? "Resetting…" : "Reset password"}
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
