import type { ReactNode } from "react";
import type { BlockType } from "@/lib/api";

export type AddCategory =
  | "suggested"
  | "social"
  | "media"
  | "tech"
  | "commerce"
  | "contact"
  | "events";

export type AddItem = {
  id: string;
  label: string;
  desc: string;
  iconBg: string;
  iconColor: string;
  icon: ReactNode;
  category: AddCategory;
  /** Surfaced in the "Suggested" tab. */
  suggested?: boolean;
  /** A plain link vs. a rich content block (gallery/booking/map). */
  kind: "link" | "block";
  block?: BlockType;
  /** Prefills the URL field (link kind only). */
  urlPrefix?: string;
  placeholder?: string;
};

// ---------------- brand & UI icons ----------------

function Globe() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 0 20M12 2a15.3 15.3 0 0 0 0 20" />
    </svg>
  );
}
function Instagram() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function TikTok() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.5 8.75a6.9 6.9 0 0 1-4.02-1.29v7.03a5.44 5.44 0 1 1-5.44-5.44c.28 0 .56.02.83.06v2.79a2.68 2.68 0 1 0 1.87 2.55V2h2.74a4.14 4.14 0 0 0 4.02 4.02v2.73Z" />
    </svg>
  );
}
function YouTube() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M23 12s0-3.5-.45-5.18a2.6 2.6 0 0 0-1.83-1.84C19.05 4.5 12 4.5 12 4.5s-7.05 0-8.72.48A2.6 2.6 0 0 0 1.45 6.82C1 8.5 1 12 1 12s0 3.5.45 5.18a2.6 2.6 0 0 0 1.83 1.84c1.67.48 8.72.48 8.72.48s7.05 0 8.72-.48a2.6 2.6 0 0 0 1.83-1.84C23 15.5 23 12 23 12ZM9.75 15.5v-7l6 3.5-6 3.5Z" />
    </svg>
  );
}
function WhatsApp() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
    </svg>
  );
}
function Spotify() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.59 14.44a.62.62 0 0 1-.86.21c-2.35-1.44-5.3-1.76-8.79-.96a.62.62 0 1 1-.28-1.21c3.8-.87 7.07-.5 9.71 1.11.3.18.39.57.22.85Zm1.23-2.73a.78.78 0 0 1-1.07.26c-2.69-1.65-6.79-2.13-9.97-1.17a.78.78 0 1 1-.45-1.49c3.63-1.1 8.15-.56 11.24 1.33.37.23.49.71.25 1.07Zm.1-2.85c-3.23-1.92-8.55-2.1-11.63-1.16a.94.94 0 1 1-.54-1.8c3.54-1.07 9.42-.86 13.13 1.34a.94.94 0 0 1-.96 1.62Z" />
    </svg>
  );
}
function Envelope() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2Z" />
      <path d="m22 6-10 7L2 6" />
    </svg>
  );
}
function X() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.75 3h3.07l-6.71 7.67L22 21h-6.18l-4.84-6.33L5.44 21H2.37l7.18-8.2L2 3h6.34l4.37 5.78L17.75 3Zm-1.08 16.16h1.7L7.42 4.74H5.6l11.07 14.42Z" />
    </svg>
  );
}
function Facebook() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.5-3.9 3.77-3.9 1.1 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.45 2.9h-2.33V22c4.78-.76 8.44-4.92 8.44-9.94Z" />
    </svg>
  );
}
function LinkedIn() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M4.98 3.5A2.49 2.49 0 1 1 5 8.48a2.49 2.49 0 0 1-.02-4.98ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.05a4.2 4.2 0 0 1 3.78-2.08c4.04 0 4.79 2.66 4.79 6.12V21h-4v-5.05c0-1.2-.02-2.76-1.68-2.76-1.68 0-1.94 1.31-1.94 2.67V21h-3.99V9.75H9.5Z" />
    </svg>
  );
}
function Snapchat() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2c2.6 0 4.3 1.9 4.4 4.6.03.7 0 1.4-.03 2 .3.2.7.3 1.1.2.3-.1.6-.2.9-.2.5 0 1 .3 1 .8 0 .6-.7.9-1.3 1.1-.4.15-.9.3-1 .6-.1.3.1.7.3 1 .7 1.2 1.9 2.1 3.2 2.5.3.1.5.3.5.6 0 .5-.9.9-2.4 1.1-.1.3-.2.7-.3 1-.1.3-.3.4-.6.4-.4 0-.9-.2-1.6-.2-.9 0-1.3.1-2 .6-.8.6-1.6 1.2-3 1.2s-2.2-.6-3-1.2c-.7-.5-1.1-.6-2-.6-.7 0-1.2.2-1.6.2-.3 0-.5-.1-.6-.4-.1-.3-.2-.7-.3-1C3.9 18.4 3 18 3 17.5c0-.3.2-.5.5-.6 1.3-.4 2.5-1.3 3.2-2.5.2-.3.4-.7.3-1-.1-.3-.6-.45-1-.6C5.4 12.6 4.7 12.3 4.7 11.7c0-.5.5-.8 1-.8.3 0 .6.1.9.2.4.1.8 0 1.1-.2-.03-.6-.06-1.3-.03-2C7.7 3.9 9.4 2 12 2Z" />
    </svg>
  );
}
function Threads() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M16.5 11.4c-.1 0-.2-.1-.3-.1-.2-2.6-1.7-4.1-4.2-4.1-1.5 0-2.8.6-3.5 1.8l1.4.9c.5-.8 1.3-1 2.1-1 1 0 1.7.3 2.1 1 .2.3.4.7.5 1.2-.7-.1-1.4-.2-2.2-.2-2.2.1-3.6 1.4-3.5 3.1.1 1.5 1.4 2.5 3.1 2.4 1.3-.1 2.3-.6 3-1.6.5-.7.7-1.6.8-2.6.7.4 1.2 1 1.5 1.7.5 1.2.5 3.1-1 4.6-1.3 1.3-2.9 1.9-5.2 1.9-2.6 0-4.5-.8-5.8-2.4C4.1 17 3.5 15 3.5 12s.6-5 1.8-6.5C6.6 3.9 8.5 3.1 11.1 3.1c2.6 0 4.6.8 5.9 2.5.6.8 1.1 1.8 1.4 3l1.6-.4c-.3-1.5-.9-2.7-1.7-3.7C18 2.3 15.5 1.3 12.3 1.3h-.1C9 1.3 6.5 2.3 4.9 4.4 3.4 6.3 2.7 8.8 2.7 12v.1c0 3.2.7 5.7 2.2 7.6 1.6 2 4.1 3 7.3 3.1h.1c2.7 0 4.7-.7 6.3-2.3 2.1-2.1 2-4.7 1.3-6.3-.5-1.1-1.4-2-2.7-2.6Zm-4.3 4c-.9.1-1.9-.3-1.9-1 0-.5.4-1.1 1.9-1.2h.4c.6 0 1.2.1 1.7.2-.2 1.5-.9 2-2.1 2Z" />
    </svg>
  );
}
function Pinterest() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.06 2.42 7.55 5.9 9.11-.08-.77-.15-1.96.03-2.8.17-.72 1.1-4.68 1.1-4.68s-.28-.56-.28-1.39c0-1.3.76-2.27 1.7-2.27.8 0 1.19.6 1.19 1.32 0 .8-.51 2-.78 3.11-.22.94.47 1.7 1.4 1.7 1.67 0 2.96-1.77 2.96-4.32 0-2.26-1.62-3.84-3.94-3.84-2.68 0-4.26 2.01-4.26 4.09 0 .81.31 1.68.7 2.15.08.09.09.17.07.27-.08.32-.25 1-.28 1.14-.04.18-.15.22-.34.13-1.25-.58-2.03-2.4-2.03-3.86 0-3.14 2.28-6.02 6.58-6.02 3.45 0 6.14 2.46 6.14 5.75 0 3.43-2.16 6.19-5.16 6.19-1.01 0-1.96-.52-2.28-1.14l-.62 2.37c-.22.87-.83 1.96-1.24 2.62.93.29 1.92.44 2.95.44 5.52 0 10-4.48 10-10S17.52 2 12 2Z" />
    </svg>
  );
}
function Discord() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20 4.5A18 18 0 0 0 15.5 3l-.3.5c1.6.4 2.9 1 4.1 1.8A15 15 0 0 0 4.7 5.3 12.9 12.9 0 0 1 8.8 3.5L8.5 3A18 18 0 0 0 4 4.5C1.5 8.3 1 12 1.2 15.6A18 18 0 0 0 6.7 18l.8-1.2c-.9-.3-1.7-.7-2.4-1.2l.6-.4a12.9 12.9 0 0 0 11.4 0l.6.4c-.7.5-1.5.9-2.4 1.2l.8 1.2a18 18 0 0 0 5.5-2.4c.4-4.2-.6-7.9-2.9-11.1ZM8.7 13.6c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8Zm6.6 0c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8Z" />
    </svg>
  );
}
function Twitch() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M4 3 3.2 6.5v11.7h4V22h3l3.5-3.8h4L21 13V3H4Zm15 9-2 2.2h-4L10 17v-2.8H6.5V5H19v7Z" />
      <path d="M12.5 7h1.8v5h-1.8V7Zm4 0h1.8v5h-1.8V7Z" />
    </svg>
  );
}
function Telegram() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M21.94 4.9 18.9 19.2c-.22 1.02-.83 1.27-1.68.79l-4.64-3.42-2.24 2.16c-.25.25-.46.46-.94.46l.33-4.79 8.65-7.82c.37-.33-.08-.52-.58-.19L7.44 13.1l-4.57-1.43c-1-.31-1.02-.99.21-1.47L20.65 3.4c.82-.3 1.54.2 1.29 1.5Z" />
    </svg>
  );
}
function SoundCloud() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M2 14v3h1v-3H2Zm2-1v4h1v-4H4Zm2-1.5v5.5h1v-5.5H6Zm2-1v6.5h1V10.5H8Zm2-1v7.5h1V9.5h-1Zm2 7.5h6.4a3.3 3.3 0 0 0 .3-6.58A5 5 0 0 0 12 8v8Z" />
    </svg>
  );
}
function GitHub() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}
function Behance() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M9.05 11.02c.9-.44 1.38-1.15 1.38-2.2 0-2.07-1.53-2.82-3.42-2.82H2v11.9h5.16c2.05 0 4.04-.98 4.04-3.32 0-1.5-.68-2.98-2.15-3.56ZM4.62 8h2.16c.85 0 1.61.24 1.61 1.24 0 .9-.6 1.27-1.44 1.27H4.62V8Zm2.42 7.9H4.62v-3.3h2.47c1 0 1.72.44 1.72 1.55 0 1.28-.79 1.75-1.77 1.75ZM21.94 9.53h-5.06v1.28h5.06V9.53ZM19.45 10.83c-2.44 0-3.93 1.73-3.93 4.1 0 2.46 1.42 4.07 3.98 4.07 1.94 0 3.2-.87 3.8-2.72h-2c-.21.7-.87 1.07-1.75 1.07-1.19 0-1.81-.7-1.87-1.93h5.77c.15-2.53-1.12-4.59-4-4.59Zm-1.76 3.27c.09-1.02.7-1.66 1.75-1.66 1.03 0 1.6.7 1.68 1.66h-3.43Z" />
    </svg>
  );
}
function Dribbble() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32M8.56 2.75c4.37 6 6 9.42 8.03 17.72" />
    </svg>
  );
}
function Medium() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M4.4 7.5a.9.9 0 0 0-.3-.76L2.5 4.8V4.5h4.9l3.8 8.3 3.3-8.3H21v.3l-1.4 1.3a.4.4 0 0 0-.16.4v9.6a.4.4 0 0 0 .16.4l1.36 1.3v.3h-6.9v-.3l1.4-1.4c.14-.14.14-.18.14-.4V7.7l-3.9 9.9h-.53L6.9 7.7v6.6c-.04.3.06.6.27.8l1.83 2.2v.3H3.7v-.3l1.83-2.2c.2-.2.3-.5.25-.8V7.5Z" />
    </svg>
  );
}
function Figma() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M8.5 2h3.5v6.7H8.5A3.35 3.35 0 0 1 8.5 2Z" />
      <path d="M8.5 8.7h3.5v6.6H8.5a3.3 3.3 0 0 1 0-6.6Z" />
      <path d="M12 2h3.5a3.35 3.35 0 0 1 0 6.7H12V2Z" />
      <circle cx="15.5" cy="12" r="3.3" />
      <path d="M8.5 15.3H12v3.3a3.35 3.35 0 1 1-3.5-3.3Z" />
    </svg>
  );
}
function Phone() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.3 1l-2.2 2.2Z" />
    </svg>
  );
}
function Gallery() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-3.5-3.5a2 2 0 0 0-2.8 0L6 20" />
    </svg>
  );
}
function Calendar() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
      <path d="m9 16 2 2 4-4" />
    </svg>
  );
}
function MapPin() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
function PayPal() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M9.6 5.7c.15-.55.65-.95 1.23-.95h4.5c2.9 0 4.9 2 4.4 4.9a5.9 5.9 0 0 1-5.8 4.9h-2l-.6 3.75c-.08.5-.5.85-1 .85H7.5c-.32 0-.55-.28-.5-.6l1.9-11.8c.1-.6.35-1.05.7-1.05Z" opacity=".55" />
      <path d="M7.5 20.5 8.9 13H6l.4-2.6c.2-1.2 1.2-2.1 2.4-2.1h4.4c2.6 0 4.4 1.8 4 4.3-.4 2.9-2.8 5-5.8 5H9.4l-.5 2.9H7.5Zm3.5-9.6-.6 3.8h1.7c1.5 0 2.8-1.1 3-2.6.2-1.4-.7-2.4-2.1-2.4h-1.4c-.3 0-.5.1-.6.4Z" />
    </svg>
  );
}
function KoFi() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M2 4h15.5a3.5 3.5 0 0 1 0 7H17c-.5 2.9-2.7 5-6.3 5H7c-2.8 0-5-2.2-5-5V4Zm15.5 2H17v3h.5a1.5 1.5 0 0 0 0-3Z" />
    </svg>
  );
}
function Patreon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <circle cx="15" cy="9.2" r="5.7" />
      <path d="M4 3h3.2v18H4z" />
    </svg>
  );
}
function Coffee() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Zm13 1h1.5a2.5 2.5 0 0 1 0 5H17v-2h.5a.5.5 0 0 0 0-1H17v-2Z" />
      <path d="M8 2c-.5 1 .5 1.5.5 2.7 0 .8-.5 1.3-.5 1.3M12 2c-.5 1 .5 1.5.5 2.7 0 .8-.5 1.3-.5 1.3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function Etsy() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M8.3 3.5h9.3l.2 3.5h-.9c-.35-1.6-.7-2.1-2.4-2.1H10v5.7h1.9c1.25 0 1.55-.55 1.8-1.7h.9v4.7h-.9c-.2-1.05-.55-1.7-1.8-1.7H10v4.9c0 .85.4 1.15 1.5 1.15h2.8c1.7 0 2.2-.55 2.85-2.45l.85.2-.95 3.85H4.9v-.85c1.6-.1 1.8-.3 1.8-1.45V6.3c0-1.05-.3-1.25-1.8-1.45v-.85Z" />
    </svg>
  );
}
function Reddit() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <circle cx="12" cy="14.2" r="6" />
      <circle cx="19" cy="7.5" r="1.6" />
      <path d="M12 8.2 13 3l4.2.9" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="9.3" cy="14" r="1.1" fill="#fff" />
      <circle cx="14.7" cy="14" r="1.1" fill="#fff" />
      <path d="M9 17c1.3 1 4.7 1 6 0" fill="none" stroke="#fff" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}
function Messenger() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2C6.5 2 2 6.1 2 11.5c0 3 1.5 5.7 3.8 7.5V22l3.5-1.9c.9.2 1.8.4 2.7.4 5.5 0 10-4.1 10-9.5S17.5 2 12 2Zm1 12.5-2.6-2.8-5 2.8 5.5-5.9 2.7 2.8 4.9-2.8-5.5 5.9Z" />
    </svg>
  );
}
function AppleMusic() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.5 2c-.3 0-.6 0-1 .1L9.8 3.6c-1.4.3-2.3 1.4-2.3 2.8v9.4a3 3 0 0 0-1.5-.4c-1.7 0-3 1.2-3 2.7s1.3 2.7 3 2.7 3-1.2 3-2.7V8.4l8-1.6v7.3a3 3 0 0 0-1.5-.4c-1.7 0-3 1.2-3 2.7s1.3 2.7 3 2.7 3-1.2 3-2.7V3.3c0-.8-.6-1.3-1-1.3Z" />
    </svg>
  );
}
function Vimeo() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M22 6.8c-.1 2-1.5 4.7-4.1 8.1-2.7 3.5-5 5.3-6.9 5.3-1.2 0-2.1-1.1-3-3.2C7 14.2 6.2 9.6 5 9.6c-.1 0-.5.3-1.3.9L3 9.3c1.6-1.4 4.1-3.9 5.4-4.1 1.5-.1 2.4.9 2.8 3.1.5 3 1 4.8 1.6 5.4.4.4.8.5 1.3-.1.7-.7 1.7-1.9 1.8-3.2.1-1.4-.6-2.1-1.9-2.1-.4 0-.9.1-1.4.3C13.3 5 15.4 2 18.7 2c2.4 0 3.5 1.6 3.3 4.8Z" />
    </svg>
  );
}
function ProductHunt() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M13 8H9.5v8H11v-2.5h2c1.9 0 3.2-1.2 3.2-2.75S14.9 8 13 8Zm0 4H11v-2.5h2c.8 0 1.2.5 1.2 1.25S13.8 12 13 12Z" fill="#fff" />
    </svg>
  );
}
function Notion() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M4 4.5 15.5 3.7c1.4-.1 1.8.2 2.7.9l3.6 2.6c.6.4.8.7.8 1.2V19c0 .9-.3 1.5-1.6 1.6l-13.5.8c-.9.05-1.3-.1-1.8-.7L3 18.3c-.5-.7-.7-1.2-.7-1.9V6c0-.9.4-1.4 1.7-1.5Z" fillOpacity=".12" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M8 8v8l1.8-.1V9.6L14.3 16l1.9-.1V7.9l-1.8.1v6L10.1 8 8 8Z" />
    </svg>
  );
}
function CodePen() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 2 22 9v6l-10 7L2 15V9l10-7Z" />
      <path d="M2 9l10 7 10-7M2 15l10-7 10 7M12 2v20" />
    </svg>
  );
}
function StackOverflow() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17 21v-6h2v8H3v-8h2v6h12Z" />
      <path d="M6.3 14.5 15.6 16l.3-1.9-9.3-1.5-.3 1.9Zm.8-3.8 8.6 4 .8-1.8-8.6-4-.8 1.8Zm1.9-3.6 7.3 6.1 1.2-1.5-7.3-6.1-1.2 1.5ZM12.2 3l-1.6 1.2 5.6 7.4 1.6-1.2L12.2 3ZM6 18h9v-2H6v2Z" />
    </svg>
  );
}

// ---------------- sidebar category icons ----------------

function BulbIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1h6c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2Z" />
    </svg>
  );
}
function HeartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20.8 6.6a5 5 0 0 0-7.1 0L12 8.3l-1.7-1.7a5 5 0 0 0-7.1 7.1l1.7 1.7L12 22l7.1-7.1 1.7-1.7a5 5 0 0 0 0-7.1Z" />
    </svg>
  );
}
function PlayCircleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="m10 8 6 4-6 4V8Z" />
    </svg>
  );
}
function CodeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
    </svg>
  );
}
function BagIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4H6ZM3 6h18M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}
function UserIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 21a8 8 0 0 0-16 0" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}
function DotsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <circle cx="5" cy="12" r="1.6" />
      <circle cx="12" cy="12" r="1.6" />
      <circle cx="19" cy="12" r="1.6" />
    </svg>
  );
}

export const ADD_CATEGORIES: { id: AddCategory | "all"; label: string; icon: ReactNode }[] = [
  { id: "suggested", label: "Suggested", icon: <BulbIcon /> },
  { id: "social", label: "Social", icon: <HeartIcon /> },
  { id: "media", label: "Media", icon: <PlayCircleIcon /> },
  { id: "tech", label: "Tech", icon: <CodeIcon /> },
  { id: "commerce", label: "Commerce", icon: <BagIcon /> },
  { id: "contact", label: "Contact", icon: <UserIcon /> },
  { id: "events", label: "Events", icon: <Calendar /> },
  { id: "all", label: "View all", icon: <DotsIcon /> },
];

export const ADD_ITEMS: AddItem[] = [
  // Social
  { id: "instagram", label: "Instagram", desc: "Display your posts and reels", category: "social", suggested: true, kind: "link", urlPrefix: "https://instagram.com/", placeholder: "https://instagram.com/username", iconBg: "bg-gradient-to-br from-[#f09433] via-[#dc2743] to-[#bc1888]", iconColor: "text-white", icon: <Instagram /> },
  { id: "tiktok", label: "TikTok", desc: "Share your TikTok profile", category: "social", suggested: true, kind: "link", urlPrefix: "https://tiktok.com/@", placeholder: "https://tiktok.com/@username", iconBg: "bg-black", iconColor: "text-white", icon: <TikTok /> },
  { id: "x", label: "X (Twitter)", desc: "Share your X profile", category: "social", kind: "link", urlPrefix: "https://x.com/", placeholder: "https://x.com/username", iconBg: "bg-black", iconColor: "text-white", icon: <X /> },
  { id: "facebook", label: "Facebook", desc: "Link to your page or profile", category: "social", kind: "link", urlPrefix: "https://facebook.com/", placeholder: "https://facebook.com/yourpage", iconBg: "bg-[#1877F2]", iconColor: "text-white", icon: <Facebook /> },
  { id: "linkedin", label: "LinkedIn", desc: "Your professional profile", category: "social", kind: "link", urlPrefix: "https://linkedin.com/in/", placeholder: "https://linkedin.com/in/name", iconBg: "bg-[#0A66C2]", iconColor: "text-white", icon: <LinkedIn /> },
  { id: "snapchat", label: "Snapchat", desc: "Add your Snapchat", category: "social", kind: "link", urlPrefix: "https://snapchat.com/add/", placeholder: "https://snapchat.com/add/username", iconBg: "bg-[#FFFC00]", iconColor: "text-black", icon: <Snapchat /> },
  { id: "threads", label: "Threads", desc: "Share your Threads profile", category: "social", kind: "link", urlPrefix: "https://threads.net/@", placeholder: "https://threads.net/@username", iconBg: "bg-black", iconColor: "text-white", icon: <Threads /> },
  { id: "pinterest", label: "Pinterest", desc: "Share your boards", category: "social", kind: "link", urlPrefix: "https://pinterest.com/", placeholder: "https://pinterest.com/username", iconBg: "bg-[#E60023]", iconColor: "text-white", icon: <Pinterest /> },
  { id: "discord", label: "Discord", desc: "Invite people to your server", category: "social", kind: "link", placeholder: "https://discord.gg/invite", iconBg: "bg-[#5865F2]", iconColor: "text-white", icon: <Discord /> },
  { id: "twitch", label: "Twitch", desc: "Share your live streams", category: "social", kind: "link", urlPrefix: "https://twitch.tv/", placeholder: "https://twitch.tv/username", iconBg: "bg-[#9146FF]", iconColor: "text-white", icon: <Twitch /> },
  { id: "telegram", label: "Telegram", desc: "Link to your Telegram", category: "social", kind: "link", urlPrefix: "https://t.me/", placeholder: "https://t.me/username", iconBg: "bg-[#26A5E4]", iconColor: "text-white", icon: <Telegram /> },
  { id: "reddit", label: "Reddit", desc: "Link to your profile or community", category: "social", kind: "link", urlPrefix: "https://reddit.com/user/", placeholder: "https://reddit.com/user/username", iconBg: "bg-[#FF4500]", iconColor: "text-white", icon: <Reddit /> },
  { id: "messenger", label: "Messenger", desc: "Chat on Messenger", category: "social", kind: "link", urlPrefix: "https://m.me/", placeholder: "https://m.me/username", iconBg: "bg-gradient-to-br from-[#00B2FF] to-[#006AFF]", iconColor: "text-white", icon: <Messenger /> },

  // Media
  { id: "youtube", label: "YouTube", desc: "Share YouTube videos", category: "media", suggested: true, kind: "link", placeholder: "https://youtube.com/@channel", iconBg: "bg-[#FF0000]", iconColor: "text-white", icon: <YouTube /> },
  { id: "spotify", label: "Spotify", desc: "Share your latest or favorite music", category: "media", suggested: true, kind: "link", placeholder: "https://open.spotify.com/...", iconBg: "bg-[#1DB954]", iconColor: "text-white", icon: <Spotify /> },
  { id: "apple-music", label: "Apple Music", desc: "Share a song, album or playlist", category: "media", kind: "link", placeholder: "https://music.apple.com/...", iconBg: "bg-gradient-to-br from-[#FA5C7C] to-[#FA233B]", iconColor: "text-white", icon: <AppleMusic /> },
  { id: "soundcloud", label: "SoundCloud", desc: "Share your tracks", category: "media", kind: "link", urlPrefix: "https://soundcloud.com/", placeholder: "https://soundcloud.com/username", iconBg: "bg-[#FF5500]", iconColor: "text-white", icon: <SoundCloud /> },
  { id: "vimeo", label: "Vimeo", desc: "Share a video", category: "media", kind: "link", placeholder: "https://vimeo.com/...", iconBg: "bg-[#1AB7EA]", iconColor: "text-white", icon: <Vimeo /> },
  { id: "gallery", label: "Image gallery", desc: "Display a gallery of images", category: "media", suggested: true, kind: "block", block: "gallery", iconBg: "bg-coral", iconColor: "text-white", icon: <Gallery /> },

  // Tech
  { id: "github", label: "GitHub", desc: "Show your repositories", category: "tech", suggested: true, kind: "link", urlPrefix: "https://github.com/", placeholder: "https://github.com/username", iconBg: "bg-[#181717]", iconColor: "text-white", icon: <GitHub /> },
  { id: "behance", label: "Behance", desc: "Showcase your creative work", category: "tech", kind: "link", urlPrefix: "https://behance.net/", placeholder: "https://behance.net/username", iconBg: "bg-[#1769FF]", iconColor: "text-white", icon: <Behance /> },
  { id: "dribbble", label: "Dribbble", desc: "Share your design shots", category: "tech", kind: "link", urlPrefix: "https://dribbble.com/", placeholder: "https://dribbble.com/username", iconBg: "bg-[#EA4C89]", iconColor: "text-white", icon: <Dribbble /> },
  { id: "medium", label: "Medium", desc: "Share your articles", category: "tech", kind: "link", urlPrefix: "https://medium.com/@", placeholder: "https://medium.com/@username", iconBg: "bg-black", iconColor: "text-white", icon: <Medium /> },
  { id: "figma", label: "Figma", desc: "Share your design files", category: "tech", kind: "link", urlPrefix: "https://figma.com/@", placeholder: "https://figma.com/@username", iconBg: "bg-[#0D0D0D]", iconColor: "text-white", icon: <Figma /> },
  { id: "producthunt", label: "Product Hunt", desc: "Share a launch or your profile", category: "tech", kind: "link", urlPrefix: "https://producthunt.com/@", placeholder: "https://producthunt.com/@username", iconBg: "bg-[#DA552F]", iconColor: "text-white", icon: <ProductHunt /> },
  { id: "notion", label: "Notion", desc: "Share a public Notion page", category: "tech", kind: "link", placeholder: "https://notion.so/...", iconBg: "bg-black", iconColor: "text-white", icon: <Notion /> },
  { id: "codepen", label: "CodePen", desc: "Show off your code demos", category: "tech", kind: "link", urlPrefix: "https://codepen.io/", placeholder: "https://codepen.io/username", iconBg: "bg-black", iconColor: "text-white", icon: <CodePen /> },
  { id: "stackoverflow", label: "Stack Overflow", desc: "Link to your profile", category: "tech", kind: "link", urlPrefix: "https://stackoverflow.com/users/", placeholder: "https://stackoverflow.com/users/...", iconBg: "bg-[#F58025]", iconColor: "text-white", icon: <StackOverflow /> },

  // Commerce
  { id: "website", label: "Website", desc: "Any link — blog, portfolio, store", category: "commerce", suggested: true, kind: "link", placeholder: "https://your-site.com", iconBg: "bg-ink", iconColor: "text-white", icon: <Globe /> },
  { id: "paypal", label: "PayPal", desc: "Accept payments or donations", category: "commerce", kind: "link", urlPrefix: "https://paypal.me/", placeholder: "https://paypal.me/username", iconBg: "bg-[#003087]", iconColor: "text-white", icon: <PayPal /> },
  { id: "kofi", label: "Ko-fi", desc: "Get support from your fans", category: "commerce", kind: "link", urlPrefix: "https://ko-fi.com/", placeholder: "https://ko-fi.com/username", iconBg: "bg-[#FF5E5B]", iconColor: "text-white", icon: <KoFi /> },
  { id: "patreon", label: "Patreon", desc: "Get support from your patrons", category: "commerce", kind: "link", urlPrefix: "https://patreon.com/", placeholder: "https://patreon.com/username", iconBg: "bg-[#FF424D]", iconColor: "text-white", icon: <Patreon /> },
  { id: "buymeacoffee", label: "Buy Me a Coffee", desc: "Get one-off support", category: "commerce", kind: "link", urlPrefix: "https://buymeacoffee.com/", placeholder: "https://buymeacoffee.com/username", iconBg: "bg-[#FFDD00]", iconColor: "text-black", icon: <Coffee /> },
  { id: "etsy", label: "Etsy", desc: "Link to your shop", category: "commerce", kind: "link", urlPrefix: "https://etsy.com/shop/", placeholder: "https://etsy.com/shop/name", iconBg: "bg-[#F1641E]", iconColor: "text-white", icon: <Etsy /> },

  // Contact
  { id: "email", label: "Email", desc: "A mailto link", category: "contact", suggested: true, kind: "link", urlPrefix: "mailto:", placeholder: "you@example.com", iconBg: "bg-primary", iconColor: "text-white", icon: <Envelope /> },
  { id: "whatsapp", label: "WhatsApp", desc: "Chat on WhatsApp", category: "contact", suggested: true, kind: "link", urlPrefix: "https://wa.me/", placeholder: "https://wa.me/261340000000", iconBg: "bg-[#25D366]", iconColor: "text-white", icon: <WhatsApp /> },
  { id: "phone", label: "Phone", desc: "A tap-to-call number", category: "contact", kind: "link", urlPrefix: "tel:", placeholder: "+261340000000", iconBg: "bg-mint", iconColor: "text-white", icon: <Phone /> },
  { id: "map", label: "Map", desc: "Pin a place with Google Maps", category: "contact", kind: "block", block: "map", iconBg: "bg-mint", iconColor: "text-white", icon: <MapPin /> },

  // Events
  { id: "booking", label: "Booking", desc: "Let people book a time with you", category: "events", suggested: true, kind: "block", block: "booking", iconBg: "bg-primary", iconColor: "text-white", icon: <Calendar /> },
];
