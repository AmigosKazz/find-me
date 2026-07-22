import type { NetworkConfig } from "@/lib/social";

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.5 8.75a6.9 6.9 0 0 1-4.02-1.29v7.03a5.44 5.44 0 1 1-5.44-5.44c.28 0 .56.02.83.06v2.79a2.68 2.68 0 1 0 1.87 2.55V2h2.74a4.14 4.14 0 0 0 4.02 4.02v2.73Z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2Z" />
      <path d="m22 6-10 7L2 6" />
    </svg>
  );
}

export const NETWORKS: NetworkConfig[] = [
  {
    id: "instagram",
    label: "Instagram",
    inputLabel: "Enter Instagram Username",
    example: "@instagramusername",
    type: "text",
    render: (v) => `https://instagram.com/${v.replace(/^@/, "")}`,
    icon: <InstagramIcon />,
  },
  {
    id: "tiktok",
    label: "TikTok",
    inputLabel: "Enter TikTok Username",
    example: "@tiktokuser",
    type: "text",
    render: (v) => `https://tiktok.com/@${v.replace(/^@/, "")}`,
    icon: <TikTokIcon />,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    inputLabel: "Enter WhatsApp Number",
    example: "+261 34 12 345 67",
    type: "tel",
    render: (v) => `https://wa.me/${v.replace(/[^\d]/g, "")}`,
    icon: <WhatsAppIcon />,
  },
  {
    id: "email",
    label: "Email",
    inputLabel: "Enter Email Address",
    example: "you@example.com",
    type: "email",
    render: (v) => `mailto:${v}`,
    icon: <EmailIcon />,
  },
];
