import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const thiket = localFont({
  variable: "--font-thiket",
  src: [
    { path: "../public/font/thiket-typeface/Thiket-Regular.woff", weight: "400", style: "normal" },
    { path: "../public/font/thiket-typeface/Thiket-Italic.woff", weight: "400", style: "italic" },
  ],
});

const pally = localFont({
  variable: "--font-pally",
  src: [{ path: "../public/font/paly/Pally-Bold.otf", weight: "700", style: "normal" }],
});

const clash = localFont({
  variable: "--font-clash",
  src: [
    { path: "../public/font/clash-display-font/ClashDisplay-Regular.otf", weight: "400", style: "normal" },
    { path: "../public/font/clash-display-font/ClashDisplay-Medium.otf", weight: "500", style: "normal" },
    { path: "../public/font/clash-display-font/ClashDisplay-Semibold.otf", weight: "600", style: "normal" },
    { path: "../public/font/clash-display-font/ClashDisplay-Bold.otf", weight: "700", style: "normal" },
  ],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Find-Me — Your corner of the internet",
  description:
    "Build a beautiful personal homepage in minutes. Videos, portfolio, booking, music, products — everything you are, one link.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable} ${thiket.variable} ${clash.variable} ${pally.variable} h-full antialiased`}>
      <body className="noise min-h-full flex flex-col">{children}</body>
    </html>
  );
}
