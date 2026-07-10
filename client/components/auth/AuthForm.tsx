"use client";

import Link from "next/link";
import { useState } from "react";
import Magnetic from "@/components/ui/Magnetic";
import SocialButtons from "@/components/auth/SocialButtons";

function EyeIcon({ off }: { off: boolean }) {
  return off ? (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 10 8 10 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
      <path d="M6.61 6.61A18.4 18.4 0 0 0 2 12s3 8 10 8a9.1 9.1 0 0 0 5.39-1.61M2 2l20 20" />
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M2 12s3-8 10-8 10 8 10 8-3 8-10 8-10-8-10-8Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

const field =
  "peer h-14 w-full rounded-2xl border border-ink/12 bg-white/70 px-4 pt-4 text-sm font-medium outline-none transition-all duration-200 placeholder:text-transparent focus:border-ink focus:bg-white focus:ring-4 focus:ring-ink/5";
const label =
  "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium text-ink-soft transition-all duration-200 peer-focus:top-3 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:text-ink peer-[:not(:placeholder-shown)]:top-3 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-semibold";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const [show, setShow] = useState(false);
  const isLogin = mode === "login";

  return (
    <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-3">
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
        <input id="email" type="email" placeholder="Email" className={field} />
        <label htmlFor="email" className={label}>
          {isLogin ? "Email or username" : "Email"}
        </label>
      </div>

      <div className="relative">
        <input
          id="password"
          type={show ? "text" : "password"}
          placeholder="Password"
          className={`${field} pr-12`}
        />
        <label htmlFor="password" className={label}>
          Password
        </label>
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          aria-label={show ? "Hide password" : "Show password"}
          className="absolute right-3 top-1/2 -translate-y-1/2 grid size-8 place-items-center rounded-full text-ink-soft transition-colors hover:bg-ink/5 hover:text-ink"
        >
          <EyeIcon off={show} />
        </button>
      </div>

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
          <a href="#" className="font-semibold text-ink transition-colors hover:text-coral">
            Forgot password?
          </a>
        </div>
      ) : (
        <p className="px-1 text-xs leading-relaxed text-ink-soft">
          By creating an account you agree to our{" "}
          <a href="#" className="font-semibold text-ink underline underline-offset-2">Terms</a> and{" "}
          <a href="#" className="font-semibold text-ink underline underline-offset-2">Privacy Notice</a>.
        </p>
      )}

      <Magnetic strength={0.2} className="mt-1 block w-full">
        <button
          type="submit"
          className="group flex h-14 w-full items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-cream transition-all duration-300 hover:scale-[1.02] hover:shadow-pop active:scale-95"
        >
          {isLogin ? "Log in" : "Create my page"}
          <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>→</span>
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
