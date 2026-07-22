import type { Metadata } from "next";
import Link from "next/link";
import LogoMark from "@/components/ui/LogoMark";
import ResetPasswordWizard from "@/components/auth/ResetPasswordWizard";

export const metadata: Metadata = {
  title: "Reset password · find-me",
};

export default function ForgotPasswordPage() {
  return (
    <div className="flex min-h-svh flex-col px-6 py-6 sm:px-12">
      <header className="flex items-center justify-between">
        <Link
          href="/"
          className="group flex items-center gap-1.5 font-logo text-lg font-bold tracking-tight text-ink"
        >
          <LogoMark className="size-[1.05em] transition-transform duration-500 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-0.5 group-hover:-rotate-12" />
          find-me
        </Link>
        <p className="text-sm font-medium text-ink-soft">
          Remembered it?{" "}
          <Link
            href="/login"
            className="font-semibold text-ink underline decoration-coral decoration-2 underline-offset-4 transition-colors hover:text-coral"
          >
            Log in
          </Link>
        </p>
      </header>

      <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
        <ResetPasswordWizard />
      </main>

      <footer className="flex items-center justify-between text-xs font-medium text-ink-soft/70">
        <p>© {new Date().getFullYear()} find-me</p>
        <div className="flex gap-4">
          <a href="#" className="transition-colors hover:text-ink">Privacy</a>
          <a href="#" className="transition-colors hover:text-ink">Terms</a>
          <a href="#" className="transition-colors hover:text-ink">Help</a>
        </div>
      </footer>
    </div>
  );
}
