const PREFIX = "findme:pendingAvatar:";

/** Reads the not-yet-saved avatar preview (data URL) picked for this user, if any. */
export function readPendingAvatar(userId: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(PREFIX + userId);
  } catch {
    return null;
  }
}

/** Persists (or clears, when `dataUrl` is null) the not-yet-saved avatar preview. */
export function writePendingAvatar(userId: string, dataUrl: string | null): void {
  if (typeof window === "undefined") return;
  try {
    if (dataUrl) window.localStorage.setItem(PREFIX + userId, dataUrl);
    else window.localStorage.removeItem(PREFIX + userId);
  } catch {
    // localStorage unavailable (private mode / quota) — the pending preview just won't survive a refresh.
  }
}
