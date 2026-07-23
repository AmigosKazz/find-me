"use client";

import { createContext, useContext, type Dispatch, type ReactNode, type SetStateAction } from "react";
import type { LinkItem, UserInfo } from "@/lib/api";

export type AdminContextValue = {
  user: UserInfo;
  setUser: (u: UserInfo) => void;
  /** Page-supplied controls rendered in the top navbar (e.g. Save / undo). */
  headerActions: ReactNode;
  setHeaderActions: (node: ReactNode) => void;
  links: LinkItem[];
  setLinks: Dispatch<SetStateAction<LinkItem[]>>;
};

export const AdminContext = createContext<AdminContextValue | null>(null);

export function useAdmin(): AdminContextValue {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used within an AdminContext provider");
  return ctx;
}
