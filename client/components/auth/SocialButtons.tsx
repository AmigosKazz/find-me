function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#4285F4"
        d="M23.5 12.27c0-.85-.08-1.66-.22-2.45H12v4.64h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.09 3.57-5.16 3.57-8.81Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.87-3.01c-1.08.72-2.45 1.15-4.06 1.15-3.13 0-5.78-2.11-6.72-4.95H1.29v3.1A11.99 11.99 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.28a7.2 7.2 0 0 1 0-4.56v-3.1H1.29a12.02 12.02 0 0 0 0 10.76l3.99-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.77 0 3.35.61 4.6 1.8l3.43-3.43C17.94 1.19 15.24 0 12 0A11.99 11.99 0 0 0 1.29 6.62l3.99 3.1C6.22 6.88 8.87 4.77 12 4.77Z"
      />
    </svg>
  );
}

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
  return (
    <div className="flex flex-col gap-2.5">
      <button type="button" className={btn}>
        <GoogleIcon />
        Continue with Google
      </button>
      <button type="button" className={btn}>
        <AppleIcon />
        Continue with Apple
      </button>
    </div>
  );
}
