"use client";

import { createContext, useContext } from "react";

/** True when a profile template renders inside the admin phone preview rather than
 *  a real public page. Interactive shop bits (fullscreen modal, URL hash, analytics
 *  beacons) opt out of side effects when this is set. */
export const ProfilePreviewContext = createContext(false);

export function useIsPreview(): boolean {
  return useContext(ProfilePreviewContext);
}
