"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { UserInfo } from "@/lib/api";

export type AdminContextValue = {
  user: UserInfo;
  setUser: (u: UserInfo) => void;
  /** Page-supplied controls rendered in the top navbar (e.g. Save / undo). */
  headerActions: ReactNode;
  setHeaderActions: (node: ReactNode) => void;
};

export const AdminContext = createContext<AdminContextValue | null>(null);

export function useAdmin(): AdminContextValue {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used within an AdminContext provider");
  return ctx;
}
