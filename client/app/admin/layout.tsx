"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import NotificationsPanel from "@/components/admin/NotificationsPanel";
import ProfileMenu from "@/components/admin/ProfileMenu";
import ShareMenu from "@/components/admin/ShareMenu";
import { AdminContext } from "./AdminContext";
import { api, ApiError, type LinkItem, type UserInfo } from "@/lib/api";
import { clearToken, getToken } from "@/lib/auth";
import { readPendingAvatar, writePendingAvatar } from "@/lib/pendingAvatar";

function LinksIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}
function ShopIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}
function DesignIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  );
}
function AudienceIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
function InsightsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 3v18h18" />
      <path d="m7 15 4-4 4 4 5-5" />
    </svg>
  );
}
function BellIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  );
}

type NavItem = { href: string; label: string; icon: ReactNode };

const NAV: NavItem[] = [
  { href: "/admin/links", label: "Links", icon: <LinksIcon /> },
  { href: "/admin/shop", label: "Shop", icon: <ShopIcon /> },
  { href: "/admin/design", label: "Design", icon: <DesignIcon /> },
  { href: "/admin/audience", label: "Audience", icon: <AudienceIcon /> },
  { href: "/admin/insights", label: "Insights", icon: <InsightsIcon /> },
];

function titleFromPath(pathname: string): string {
  const match = NAV.find((n) => pathname.startsWith(n.href));
  return match?.label ?? "Links";
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<UserInfo | null>(null);
  const [pendingAvatarUrl, setPendingAvatarUrlState] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [notifOpen, setNotifOpen] = useState(false);
  const [headerActions, setHeaderActions] = useState<ReactNode>(null);
  const [links, setLinks] = useState<LinkItem[]>([]);

  const setPendingAvatarUrl = useCallback(
    (url: string | null) => {
      setPendingAvatarUrlState(url);
      if (user) writePendingAvatar(user.id, url);
    },
    [user],
  );

  useEffect(() => {
    if (!getToken()) {
      router.replace("/login");
      return;
    }
    api.me()
      .then((res) => {
        setUser(res.user);
        setPendingAvatarUrlState(readPendingAvatar(res.user.id));
        setLoading(false);
      })
      .catch((err) => {
        if (err instanceof ApiError && err.status === 401) {
          clearToken();
          router.replace("/login");
        } else {
          setLoading(false);
        }
      });
    api.links.list().then(setLinks).catch(() => setLinks([]));
  }, [router]);

  function onSignOut() {
    clearToken();
    router.replace("/login");
  }

  if (loading) {
    return (
      <main className="grid min-h-screen place-items-center bg-cream text-sm text-ink-soft">
        Loading…
      </main>
    );
  }
  if (!user) return null;

  const title = titleFromPath(pathname);
  const effectiveAvatarUrl = pendingAvatarUrl ?? user.avatarUrl;

  return (
    <AdminContext.Provider
      value={{ user, setUser, pendingAvatarUrl, setPendingAvatarUrl, headerActions, setHeaderActions, links, setLinks }}
    >
      <div className="grid h-screen grid-cols-[260px_1fr] overflow-hidden bg-cream text-ink">
        <aside className="flex h-screen flex-col overflow-y-auto border-r border-ink/10 bg-white">
          <div className="flex items-center justify-between gap-2 px-3 py-4">
            <ProfileMenu user={user} avatar={effectiveAvatarUrl} onSignOut={onSignOut} />
            <button
              type="button"
              onClick={() => setNotifOpen(true)}
              aria-label="Notifications"
              className="grid size-9 place-items-center rounded-full text-ink-soft transition-colors hover:bg-ink/5 hover:text-ink"
            >
              <BellIcon />
            </button>
          </div>

          <nav className="flex-1 px-3 pt-2">
            <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-wider text-ink-soft/60">
              My page
            </p>
            <ul className="flex flex-col gap-1">
              {NAV.map((item) => {
                const active = pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                        active
                          ? "bg-ink text-cream"
                          : "text-ink-soft hover:bg-ink/5 hover:text-ink"
                      }`}
                    >
                      {item.icon}
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        <main className="flex min-h-0 flex-col overflow-hidden">
          <header className="flex shrink-0 items-center justify-between gap-4 border-b border-ink/10 bg-white px-8 py-4">
            <h1 className="shrink-0 font-display text-xl font-bold">{title}</h1>
            <div className="flex items-center gap-3">
              {headerActions}
              <ShareMenu username={user.username} />
            </div>
          </header>

          <div className="flex-1 overflow-y-auto">{children}</div>
        </main>
      </div>

      <NotificationsPanel open={notifOpen} onClose={() => setNotifOpen(false)} />
    </AdminContext.Provider>
  );
}
