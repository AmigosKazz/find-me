"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { api, ApiError } from "@/lib/api";
import { setToken } from "@/lib/auth";
import { getGoogleClientId, renderGoogleButton } from "@/lib/googleAuth";

function AppleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M16.36 12.76c.03 3.25 2.85 4.33 2.88 4.34-.02.08-.45 1.54-1.48 3.06-.9 1.31-1.83 2.61-3.29 2.64-1.44.03-1.9-.85-3.55-.85-1.64 0-2.16.82-3.52.88-1.41.05-2.49-1.42-3.39-2.72C2.16 17.44.75 12.6 2.64 9.39a5.26 5.26 0 0 1 4.44-2.7c1.39-.03 2.7.94 3.55.94.85 0 2.44-1.16 4.12-.99.7.03 2.67.28 3.94 2.14-.1.06-2.35 1.37-2.33 4.09v-.11ZM13.64 3.9c.75-.9 1.25-2.17 1.11-3.42-1.08.04-2.38.72-3.15 1.62-.7.8-1.3 2.08-1.14 3.31 1.2.09 2.43-.61 3.18-1.51Z" />
    </svg>
  );
}

const btn =
  "flex w-full items-center justify-center gap-2.5 rounded-full border border-ink/10 bg-white py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-card active:scale-[0.98]";

export default function SocialButtons() {
  const router = useRouter();
  const googleRef = useRef<HTMLDivElement | null>(null);
  const [googleError, setGoogleError] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  useEffect(() => {
    if (!googleRef.current) return;
    if (!getGoogleClientId()) {
      setGoogleError("Google sign-in unavailable");
      return;
    }
    renderGoogleButton(googleRef.current, async (idToken) => {
      setApiError(null);
      try {
        const res = await api.loginWithGoogle({ idToken });
        if (res.token) setToken(res.token);
        router.push("/admin");
      } catch (err) {
        setApiError(err instanceof ApiError ? err.body.message || "Google sign-in failed" : "Network error");
      }
    }).catch((err: Error) => setGoogleError(err.message));
  }, [router]);

  return (
    <div className="flex flex-col gap-2.5">
      <div ref={googleRef} className="flex justify-center min-h-[44px]" />
      {googleError && (
        <p className="px-1 text-center text-[11px] font-medium text-ink-soft">{googleError}</p>
      )}
      {apiError && (
        <p role="alert" className="px-1 text-center text-xs font-semibold text-coral">{apiError}</p>
      )}
      <button type="button" className={btn} disabled aria-disabled="true">
        <AppleIcon />
        Continue with Apple
      </button>
    </div>
  );
}
