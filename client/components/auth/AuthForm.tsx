"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Magnetic from "@/components/ui/Magnetic";
import PasswordField from "@/components/auth/PasswordField";
import SocialButtons from "@/components/auth/SocialButtons";
import { api, ApiError } from "@/lib/api";
import { setToken } from "@/lib/auth";

const field =
  "peer h-14 w-full rounded-2xl border border-ink/12 bg-white/70 px-4 pt-4 text-sm font-medium outline-none transition-all duration-200 placeholder:text-transparent focus:border-ink focus:bg-white focus:ring-4 focus:ring-ink/5";
const label =
  "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium text-ink-soft transition-all duration-200 peer-focus:top-3 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:text-ink peer-[:not(:placeholder-shown)]:top-3 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-semibold";

const emailLike = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [emailOrUsername, setEmailOrUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notVerified, setNotVerified] = useState(false);
  const [resendMsg, setResendMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const isLogin = mode === "login";

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isLogin) return;
    setError(null);
    setNotVerified(false);
    setResendMsg(null);
    setSubmitting(true);
    try {
      const res = await api.login({ emailOrUsername, password });
      if (res.token) setToken(res.token);
      router.push("/admin");
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.status === 403 && /verified/i.test(err.body.message || "")) {
          setNotVerified(true);
          setError("Email not verified — check your inbox for the 6-digit code.");
        } else {
          setError(err.body.message || "Login failed");
        }
      } else {
        setError("Network error");
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function onResend() {
    if (!emailLike(emailOrUsername)) {
      setError("Enter your email address to resend a code.");
      return;
    }
    setError(null);
    setResendMsg(null);
    try {
      await api.resendVerification({ email: emailOrUsername });
      setResendMsg("New code sent — check your inbox.");
    } catch (err) {
      setError(err instanceof ApiError ? err.body.message || "Could not resend" : "Network error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3">
      {!isLogin && (
        <div className="relative">
          <div className="pointer-events-none absolute left-3 top-1/2 z-10 flex -translate-y-1/2 items-center text-sm font-semibold text-ink-soft">
            find-me.io/
          </div>
          <input
            id="handle"
            type="text"
            placeholder="yourname"
            className={`${field} pt-0 pl-[5.4rem] font-semibold`}
          />
        </div>
      )}

      <div className="relative">
        <input
          id="emailOrUsername"
          type="text"
          autoComplete={isLogin ? "username" : "email"}
          placeholder={isLogin ? "Email or username" : "Email"}
          value={emailOrUsername}
          onChange={(e) => setEmailOrUsername(e.target.value)}
          className={field}
        />
        <label htmlFor="emailOrUsername" className={label}>
          {isLogin ? "Email or username" : "Email"}
        </label>
      </div>

      <PasswordField
        id="password"
        label="Password"
        value={password}
        onChange={setPassword}
        autoComplete={isLogin ? "current-password" : "new-password"}
      />

      {isLogin ? (
        <div className="flex items-center justify-between px-1 text-xs font-medium">
          <label className="flex cursor-pointer items-center gap-2 text-ink-soft">
            <input type="checkbox" className="peer sr-only" />
            <span className="grid size-4 place-items-center rounded-[5px] border border-ink/25 transition-colors peer-checked:border-coral peer-checked:bg-coral peer-checked:text-white">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </span>
            Remember me
          </label>
          <Link href="/forgot-password" className="font-semibold text-ink transition-colors hover:text-coral">
            Forgot password?
          </Link>
        </div>
      ) : (
        <p className="px-1 text-xs leading-relaxed text-ink-soft">
          By creating an account you agree to our{" "}
          <a href="#" className="font-semibold text-ink underline underline-offset-2">Terms</a> and{" "}
          <a href="#" className="font-semibold text-ink underline underline-offset-2">Privacy Notice</a>.
        </p>
      )}

      {error && (
        <p role="alert" className="px-1 text-xs font-semibold text-coral">
          {error}
        </p>
      )}
      {resendMsg && !error && (
        <p className="px-1 text-xs font-semibold text-ink-soft">{resendMsg}</p>
      )}
      {notVerified && (
        <button
          type="button"
          onClick={onResend}
          className="self-start text-xs font-bold text-ink underline decoration-coral decoration-2 underline-offset-4 transition-colors hover:text-coral"
        >
          Resend verification code
        </button>
      )}

      <Magnetic strength={0.2} className="mt-1 block w-full">
        <button
          type="submit"
          disabled={submitting || (isLogin && (!emailOrUsername || !password))}
          className="group flex h-14 w-full items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-cream transition-all duration-300 enabled:hover:scale-[1.02] enabled:hover:shadow-pop enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {submitting ? "…" : isLogin ? "Log in" : "Create my page"}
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
        {isLogin ? "New here? " : "Already have a page? "}
        <Link
          href={isLogin ? "/register" : "/login"}
          className="font-semibold text-ink underline decoration-coral decoration-2 underline-offset-4"
        >
          {isLogin ? "Sign up" : "Log in"}
        </Link>
      </p>
    </form>
  );
}
