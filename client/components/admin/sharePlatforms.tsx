import type { ReactNode } from "react";

const SHARE_TEXT = "Check out my find-me page";

export type ShareAction =
  | { kind: "qr" }
  | { kind: "intent"; build: (url: string) => string }
  | { kind: "copy"; hint: string };

export type SharePlatform = {
  id: string;
  label: string;
  iconBg: string;
  iconColor: string;
  icon: ReactNode;
  action: ShareAction;
};

const enc = encodeURIComponent;

export const SHARE_PLATFORMS: SharePlatform[] = [
  {
    id: "qr",
    label: "QR code",
    iconBg: "bg-ink/8",
    iconColor: "text-ink",
    action: { kind: "qr" },
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M3 3h7v7H3V3Zm2 2v3h3V5H5Zm-2 9h7v7H3v-7Zm2 2v3h3v-3H5ZM14 3h7v7h-7V3Zm2 2v3h3V5h-3Zm-2 9h2v2h-2v-2Zm3 0h2v2h-2v-2Zm2 2h2v2h-2v-2Zm-5 1h2v2h-2v-2Zm2 2h2v2h-2v-2Zm3 0h2v2h-2v-2Z" />
      </svg>
    ),
  },
  {
    id: "instagram",
    label: "Instagram",
    iconBg: "bg-gradient-to-br from-[#f09433] via-[#dc2743] to-[#bc1888]",
    iconColor: "text-white",
    action: { kind: "copy", hint: "Link copied — paste it in your Instagram story or bio." },
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: "facebook",
    label: "Facebook",
    iconBg: "bg-[#1877f2]",
    iconColor: "text-white",
    action: { kind: "intent", build: (url) => `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}` },
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
      </svg>
    ),
  },
  {
    id: "snapchat",
    label: "Snapchat",
    iconBg: "bg-[#FFFC00]",
    iconColor: "text-ink",
    action: { kind: "copy", hint: "Link copied — paste it in your Snap." },
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 2c2.6 0 4.35 2 4.45 4.5.03.55 0 1.1.05 1.5.18.13.5.12.82-.02.36-.15.83.02.97.4.13.37-.08.75-.5.94-.35.16-.94.28-1.05.66-.08.29.25.86 1.35 1.72.6.47 1.28.77 1.87.96.32.1.45.4.34.68-.24.6-1.35.83-1.98 1.03-.2.06-.27.28-.3.5-.05.35-.15.6-.5.68-.4.1-1.02-.1-1.65.02-.55.1-.9.6-1.5.9-.5.26-1.15.51-2.36.51s-1.86-.25-2.36-.51c-.6-.3-.95-.8-1.5-.9-.63-.12-1.25.08-1.65-.02-.35-.08-.45-.33-.5-.68-.03-.22-.1-.44-.3-.5-.63-.2-1.74-.43-1.98-1.03-.11-.28.02-.58.34-.68.6-.19 1.27-.49 1.87-.96 1.1-.86 1.43-1.43 1.35-1.72-.11-.38-.7-.5-1.05-.66-.42-.19-.63-.57-.5-.94.14-.38.61-.55.97-.4.32.14.64.15.82.02.05-.4.02-.95.05-1.5C7.65 4 9.4 2 12 2Z" />
      </svg>
    ),
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    iconBg: "bg-[#25D366]",
    iconColor: "text-white",
    action: { kind: "intent", build: (url) => `https://wa.me/?text=${enc(`${SHARE_TEXT} ${url}`)}` },
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.5A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.6-.6-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 .9-2.2.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5.2.5.7 1.7.7 1.8.1.1.1.3 0 .4-.1.2-.1.3-.3.5-.1.2-.3.4-.4.5-.1.1-.3.3-.1.5.1.3.6 1 1.4 1.6 1 .8 1.7 1.1 2 1.2.2.1.4.1.5-.1.1-.2.6-.7.8-.9.1-.2.3-.2.5-.1.2.1 1.4.7 1.6.8.2.1.4.2.4.3.1.1.1.6-.1 1.1Z" />
      </svg>
    ),
  },
  {
    id: "x",
    label: "X",
    iconBg: "bg-black",
    iconColor: "text-white",
    action: { kind: "intent", build: (url) => `https://twitter.com/intent/tweet?text=${enc(SHARE_TEXT)}&url=${enc(url)}` },
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M17.5 3h3l-6.56 7.5L21.5 21h-6l-4.7-6.14L5.4 21H2.4l7.02-8.02L2.5 3h6.15l4.25 5.6L17.5 3Zm-1.05 16h1.66L8.6 4.7H6.8L16.45 19Z" />
      </svg>
    ),
  },
  {
    id: "messenger",
    label: "Messenger",
    iconBg: "bg-gradient-to-br from-[#00B2FF] to-[#006AFF]",
    iconColor: "text-white",
    action: { kind: "copy", hint: "Link copied — paste it in Messenger." },
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 2C6.48 2 2 6.15 2 11.26c0 2.91 1.45 5.51 3.72 7.21V22l3.4-1.87c.91.25 1.87.39 2.88.39 5.52 0 10-4.15 10-9.26S17.52 2 12 2Zm1.01 12.47-2.55-2.72-4.97 2.72 5.47-5.8 2.61 2.72 4.91-2.72-5.47 5.8Z" />
      </svg>
    ),
  },
  {
    id: "email",
    label: "Email",
    iconBg: "bg-primary",
    iconColor: "text-white",
    action: { kind: "intent", build: (url) => `mailto:?subject=${enc(SHARE_TEXT)}&body=${enc(url)}` },
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2Zm0 2v.4l8 5 8-5V6H4Zm16 2.3-7.47 4.67a1 1 0 0 1-1.06 0L4 8.3V18h16V8.3Z" />
      </svg>
    ),
  },
];
