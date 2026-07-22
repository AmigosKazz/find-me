import { googleFontsHref } from "@/lib/fonts";

/**
 * Injects a Google Fonts stylesheet for the given font ids.
 * React 19 hoists <link> elements into <head>, so this works in both
 * the public page and the admin preview without duplicating requests.
 */
export default function FontLoader({ ids }: { ids: (string | null | undefined)[] }) {
  const href = googleFontsHref(ids);
  if (!href) return null;
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="stylesheet" href={href} />
    </>
  );
}
