import type { ReactNode } from "react";

export type NetworkId = "instagram" | "tiktok" | "whatsapp" | "email";

export type SocialLinks = Partial<Record<NetworkId, string>>;

export type NetworkConfig = {
  id: NetworkId;
  label: string;
  inputLabel: string;
  example: string;
  type: "text" | "email" | "tel";
  render: (value: string) => string;
  icon: ReactNode;
};

const KEY_PREFIX = "findme.social.";

export function getSocial(userId: string): SocialLinks {
  if (typeof window === "undefined") return {};
  const raw = window.localStorage.getItem(KEY_PREFIX + userId);
  if (!raw) return {};
  try {
    return JSON.parse(raw) as SocialLinks;
  } catch {
    return {};
  }
}

export function setSocial(userId: string, links: SocialLinks): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY_PREFIX + userId, JSON.stringify(links));
}
