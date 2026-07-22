"use client";

import { createContext, useContext } from "react";
import type { UserInfo } from "@/lib/api";

export type AdminContextValue = {
  user: UserInfo;
  setUser: (u: UserInfo) => void;
};

export const AdminContext = createContext<AdminContextValue | null>(null);

export function useAdmin(): AdminContextValue {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used within an AdminContext provider");
  return ctx;
}
