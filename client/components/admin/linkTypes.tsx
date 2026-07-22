import type { ReactNode } from "react";

export type LinkType = {
  id: string;
  label: string;
  desc: string;
  iconBg: string;
  iconColor: string;
  icon: ReactNode;
  urlPrefix?: string;
  placeholder: string;
};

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

export const LINK_TYPES: LinkType[] = [
  {
    id: "website", label: "Website", desc: "Any link — blog, portfolio, store",
    iconBg: "bg-ink", iconColor: "text-white", icon: <Globe />,
    placeholder: "https://your-site.com",
  },
  {
    id: "instagram", label: "Instagram", desc: "Your Instagram profile",
    iconBg: "bg-gradient-to-br from-[#f09433] via-[#dc2743] to-[#bc1888]", iconColor: "text-white", icon: <Instagram />,
    urlPrefix: "https://instagram.com/", placeholder: "https://instagram.com/username",
  },
  {
    id: "tiktok", label: "TikTok", desc: "Your TikTok profile",
    iconBg: "bg-black", iconColor: "text-white", icon: <TikTok />,
    urlPrefix: "https://tiktok.com/@", placeholder: "https://tiktok.com/@username",
  },
  {
    id: "youtube", label: "YouTube", desc: "Channel or video",
    iconBg: "bg-[#FF0000]", iconColor: "text-white", icon: <YouTube />,
    placeholder: "https://youtube.com/@channel",
  },
  {
    id: "whatsapp", label: "WhatsApp", desc: "Chat on WhatsApp",
    iconBg: "bg-[#25D366]", iconColor: "text-white", icon: <WhatsApp />,
    urlPrefix: "https://wa.me/", placeholder: "https://wa.me/261340000000",
  },
  {
    id: "spotify", label: "Spotify", desc: "Track, album, or playlist",
    iconBg: "bg-[#1DB954]", iconColor: "text-white", icon: <Spotify />,
    placeholder: "https://open.spotify.com/...",
  },
  {
    id: "email", label: "Email", desc: "A mailto link",
    iconBg: "bg-primary", iconColor: "text-white", icon: <Envelope />,
    urlPrefix: "mailto:", placeholder: "you@example.com",
  },
];
