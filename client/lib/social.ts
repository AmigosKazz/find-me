import type { ReactNode } from "react";

export type NetworkId =
  | "instagram"
  | "tiktok"
  | "snapchat"
  | "whatsapp"
  | "email"
  | "github"
  | "linkedin"
  | "x"
  | "youtube"
  | "behance"
  | "dribbble"
  | "facebook";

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
