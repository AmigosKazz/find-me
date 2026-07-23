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

function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M4.98 3.5A2.49 2.49 0 1 1 5 8.48a2.49 2.49 0 0 1-.02-4.98ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.05a4.2 4.2 0 0 1 3.78-2.08c4.04 0 4.79 2.66 4.79 6.12V21h-4v-5.05c0-1.2-.02-2.76-1.68-2.76-1.68 0-1.94 1.31-1.94 2.67V21h-3.99V9.75H9.5Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.75 3h3.07l-6.71 7.67L22 21h-6.18l-4.84-6.33L5.44 21H2.37l7.18-8.2L2 3h6.34l4.37 5.78L17.75 3Zm-1.08 16.16h1.7L7.42 4.74H5.6l11.07 14.42Z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42a2.5 2.5 0 0 0-1.76 1.77A26.2 26.2 0 0 0 2 12c0 1.62.14 3.23.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77c.28-1.58.42-3.19.42-4.81s-.14-3.23-.42-4.81ZM10 15.13V8.87L15.25 12 10 15.13Z" />
    </svg>
  );
}

function BehanceIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M9.05 11.02c.9-.44 1.38-1.15 1.38-2.2 0-2.07-1.53-2.82-3.42-2.82H2v11.9h5.16c2.05 0 4.04-.98 4.04-3.32 0-1.5-.68-2.98-2.15-3.56ZM4.62 8h2.16c.85 0 1.61.24 1.61 1.24 0 .9-.6 1.27-1.44 1.27H4.62V8Zm2.42 7.9H4.62v-3.3h2.47c1 0 1.72.44 1.72 1.55 0 1.28-.79 1.75-1.77 1.75ZM21.94 9.53h-5.06v1.28h5.06V9.53ZM19.45 10.83c-2.44 0-3.93 1.73-3.93 4.1 0 2.46 1.42 4.07 3.98 4.07 1.94 0 3.2-.87 3.8-2.72h-2c-.21.7-.87 1.07-1.75 1.07-1.19 0-1.81-.7-1.87-1.93h5.77c.15-2.53-1.12-4.59-4-4.59Zm-1.76 3.27c.09-1.02.7-1.66 1.75-1.66 1.03 0 1.6.7 1.68 1.66h-3.43Z" />
    </svg>
  );
}

function DribbbleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32M8.56 2.75c4.37 6 6 9.42 8.03 17.72" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.5-3.9 3.77-3.9 1.1 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.45 2.9h-2.33V22c4.78-.76 8.44-4.92 8.44-9.94Z" />
    </svg>
  );
}

function SnapchatIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2c2.6 0 4.3 1.9 4.4 4.6.03.7 0 1.4-.03 2 .3.2.7.3 1.1.2.3-.1.6-.2.9-.2.5 0 1 .3 1 .8 0 .6-.7.9-1.3 1.1-.4.15-.9.3-1 .6-.1.3.1.7.3 1 .7 1.2 1.9 2.1 3.2 2.5.3.1.5.3.5.6 0 .5-.9.9-2.4 1.1-.1.3-.2.7-.3 1-.1.3-.3.4-.6.4-.4 0-.9-.2-1.6-.2-.9 0-1.3.1-2 .6-.8.6-1.6 1.2-3 1.2s-2.2-.6-3-1.2c-.7-.5-1.1-.6-2-.6-.7 0-1.2.2-1.6.2-.3 0-.5-.1-.6-.4-.1-.3-.2-.7-.3-1C3.9 18.4 3 18 3 17.5c0-.3.2-.5.5-.6 1.3-.4 2.5-1.3 3.2-2.5.2-.3.4-.7.3-1-.1-.3-.6-.45-1-.6C5.4 12.6 4.7 12.3 4.7 11.7c0-.5.5-.8 1-.8.3 0 .6.1.9.2.4.1.8 0 1.1-.2-.03-.6-.06-1.3-.03-2C7.7 3.9 9.4 2 12 2Z" />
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
    id: "snapchat",
    label: "Snapchat",
    inputLabel: "Enter Snapchat Username",
    example: "yourusername",
    type: "text",
    render: (v) => `https://snapchat.com/add/${v.replace(/^@/, "")}`,
    icon: <SnapchatIcon />,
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
  {
    id: "github",
    label: "GitHub",
    inputLabel: "Enter GitHub Username",
    example: "octocat",
    type: "text",
    render: (v) => `https://github.com/${v.replace(/^@/, "")}`,
    icon: <GitHubIcon />,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    inputLabel: "Enter LinkedIn Username",
    example: "in/yourname",
    type: "text",
    render: (v) => `https://linkedin.com/${v.includes("/") ? v.replace(/^\//, "") : `in/${v}`}`,
    icon: <LinkedInIcon />,
  },
  {
    id: "x",
    label: "X (Twitter)",
    inputLabel: "Enter X Username",
    example: "@yourhandle",
    type: "text",
    render: (v) => `https://x.com/${v.replace(/^@/, "")}`,
    icon: <XIcon />,
  },
  {
    id: "youtube",
    label: "YouTube",
    inputLabel: "Enter YouTube Handle",
    example: "@yourchannel",
    type: "text",
    render: (v) => `https://youtube.com/@${v.replace(/^@/, "")}`,
    icon: <YouTubeIcon />,
  },
  {
    id: "behance",
    label: "Behance",
    inputLabel: "Enter Behance Username",
    example: "yourname",
    type: "text",
    render: (v) => `https://behance.net/${v.replace(/^@/, "")}`,
    icon: <BehanceIcon />,
  },
  {
    id: "dribbble",
    label: "Dribbble",
    inputLabel: "Enter Dribbble Username",
    example: "yourname",
    type: "text",
    render: (v) => `https://dribbble.com/${v.replace(/^@/, "")}`,
    icon: <DribbbleIcon />,
  },
  {
    id: "facebook",
    label: "Facebook",
    inputLabel: "Enter Facebook Username",
    example: "yourpage",
    type: "text",
    render: (v) => `https://facebook.com/${v.replace(/^@/, "")}`,
    icon: <FacebookIcon />,
  },
];

/** The five networks surfaced by default in the admin social row. */
export const POPULAR_IDS = ["instagram", "snapchat", "facebook", "whatsapp", "email"];
