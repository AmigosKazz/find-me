export function siteBase(): string {
  if (typeof window === "undefined") return "";
  return process.env.NEXT_PUBLIC_SITE_URL || window.location.origin;
}

export function pageUrl(username: string): string {
  return `${siteBase()}/${username}`;
}

export function brandLabel(username: string): string {
  return `find-me.io/${username}`;
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export function openShareWindow(url: string): void {
  window.open(url, "_blank", "noopener,noreferrer,width=600,height=520");
}
