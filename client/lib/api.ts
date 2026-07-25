import { getToken } from "./auth";
import type { ThemeConfig } from "./theme";
import type { ProfileType, TemplateData } from "./templates";

export type Socials = Record<string, string>;

export type UserInfo = {
  id: string;
  email: string;
  username: string;
  role: "USER" | "ADMIN";
  displayName: string | null;
  bio: string | null;
  avatarUrl: string | null;
  socials: Socials;
  theme: ThemeConfig;
  profileType: ProfileType;
  templateData: TemplateData;
};

export type BlockType = "link" | "gallery" | "booking" | "map";

/** Type-specific payload: thumbnail/subtitle (link), images (gallery), address (map). */
export type BlockData = {
  thumbnail?: string;
  subtitle?: string;
  images?: string[];
  address?: string;
};

export type PublicLink = {
  id: string;
  title: string;
  url: string | null;
  type: BlockType;
  data: BlockData | null;
};

export type PublicProfile = {
  username: string;
  displayName: string | null;
  bio: string | null;
  avatarUrl: string | null;
  socials: Socials;
  theme: ThemeConfig;
  profileType: ProfileType;
  templateData: TemplateData;
  links: PublicLink[];
};

export type AuthResponse = {
  token: string | null;
  user: UserInfo;
};

export type LinkPreview = {
  title: string | null;
  description: string | null;
  image: string | null;
  siteName: string | null;
  subtitle: string | null;
  price: string | null;
};

export type EventType = "view" | "click";
export type Granularity = "daily" | "weekly" | "monthly";

export type InsightsSummary = {
  views: number;
  clicks: number;
  uniqueVisitors: number;
  returningVisitors: number;
  ctr: number;
};

export type TrendPoint = { date: string; views: number; clicks: number };
export type VisitorTrendPoint = { date: string; newVisitors: number; returningVisitors: number };
export type CategoryCount = { label: string; count: number };
export type HeatPoint = { day: number; hour: number; count: number };
export type LinkRankItem = {
  id: string;
  title: string;
  url: string | null;
  clicks: number;
  visitors: number;
  ctr: number;
};

export type GlobalInsights = {
  from: string;
  to: string;
  granularity: Granularity;
  summary: InsightsSummary;
  trend: TrendPoint[];
  visitorTrend: VisitorTrendPoint[];
  topLinks: LinkRankItem[];
  countries: CategoryCount[];
  devices: CategoryCount[];
  browsers: CategoryCount[];
  referrers: CategoryCount[];
  heatmap: HeatPoint[];
};

export type LinkInsights = {
  linkId: string;
  title: string;
  url: string | null;
  from: string;
  to: string;
  granularity: Granularity;
  summary: InsightsSummary;
  trend: TrendPoint[];
  countries: CategoryCount[];
  devices: CategoryCount[];
  browsers: CategoryCount[];
  referrers: CategoryCount[];
  heatmap: HeatPoint[];
};

export type InsightsQuery = { from?: string; to?: string; granularity?: Granularity };

function insightsQuery(q: InsightsQuery = {}): string {
  const params = new URLSearchParams();
  if (q.from) params.set("from", q.from);
  if (q.to) params.set("to", q.to);
  if (q.granularity) params.set("granularity", q.granularity);
  const s = params.toString();
  return s ? `?${s}` : "";
}

export type ApiErrorBody = {
  status?: number;
  message?: string;
  errors?: Record<string, string>;
};

export class ApiError extends Error {
  status: number;
  body: ApiErrorBody;

  constructor(status: number, body: ApiErrorBody) {
    super(body.message || `HTTP ${status}`);
    this.status = status;
    this.body = body;
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers = new Headers(init.headers);
  const isFormData = init.body instanceof FormData;
  if (init.body && !isFormData && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const res = await fetch(`/api${path}`, { ...init, headers });

  if (!res.ok) {
    let body: ApiErrorBody = {};
    try {
      body = await res.json();
    } catch {
      // no JSON body
    }
    throw new ApiError(res.status, body);
  }

  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export const api = {
  register: (data: { email: string; username: string; password: string; profileType?: ProfileType }) =>
    request<AuthResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  login: (data: { emailOrUsername: string; password: string }) =>
    request<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  verifyEmail: (data: { email: string; code: string }) =>
    request<AuthResponse>("/auth/verify-email", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  resendVerification: (data: { email: string }) =>
    request<void>("/auth/resend-verification", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  loginWithGoogle: (data: { idToken: string }) =>
    request<AuthResponse>("/auth/google", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  forgotPassword: (data: { email: string }) =>
    request<void>("/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  resetPassword: (data: { email: string; code: string; newPassword: string }) =>
    request<AuthResponse>("/auth/reset-password", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  me: () => request<AuthResponse>("/auth/me"),

  updateProfile: (data: {
    displayName?: string | null;
    bio?: string | null;
    socials?: Socials;
    theme?: ThemeConfig;
    profileType?: ProfileType;
    templateData?: TemplateData;
  }) =>
    request<UserInfo>("/users/me", {
      method: "PATCH",
      body: JSON.stringify(data),
    }),

  publicProfile: (username: string) =>
    request<PublicProfile>(`/public/${encodeURIComponent(username)}`),

  uploadAvatar: (file: File) => {
    const form = new FormData();
    form.append("file", file);
    return request<UserInfo>("/users/me/avatar", { method: "POST", body: form });
  },

  removeAvatar: () => request<UserInfo>("/users/me/avatar", { method: "DELETE" }),

  links: {
    list: () => request<LinkItem[]>("/links"),
    create: (data: { title: string; url?: string; type?: BlockType; data?: BlockData }) =>
      request<LinkItem>("/links", { method: "POST", body: JSON.stringify(data) }),
    update: (
      id: string,
      data: { title?: string; url?: string; active?: boolean; data?: BlockData },
    ) => request<LinkItem>(`/links/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
    remove: (id: string) => request<void>(`/links/${id}`, { method: "DELETE" }),
    reorder: (ids: string[]) =>
      request<LinkItem[]>("/links/reorder", { method: "PATCH", body: JSON.stringify({ ids }) }),
    uploadImage: (file: File) => {
      const form = new FormData();
      form.append("file", file);
      return request<{ url: string }>("/links/uploads", { method: "POST", body: form });
    },
    /** Fetch Open Graph metadata for a pasted URL. Fields are null when unavailable. */
    unfurl: (url: string) =>
      request<LinkPreview>(`/links/unfurl?url=${encodeURIComponent(url)}`),
  },

  insights: {
    global: (q?: InsightsQuery) =>
      request<GlobalInsights>(`/insights/global${insightsQuery(q)}`),
    forLink: (linkId: string, q?: InsightsQuery) =>
      request<LinkInsights>(`/insights/links/${linkId}${insightsQuery(q)}`),
  },

  /** Fire-and-forget analytics beacon from a public profile page. Never throws. */
  track: (data: { username: string; type: EventType; linkId?: string }) => {
    try {
      const body = JSON.stringify(data);
      const url = "/api/public/events";
      if (typeof navigator !== "undefined" && navigator.sendBeacon) {
        navigator.sendBeacon(url, new Blob([body], { type: "application/json" }));
        return;
      }
      void fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
      }).catch(() => {});
    } catch {
      // analytics must never break the page
    }
  },
};

export type LinkItem = {
  id: string;
  title: string;
  url: string | null;
  position: number;
  active: boolean;
  type: BlockType;
  data: BlockData | null;
};

export function toPublicLinks(links: LinkItem[]): PublicLink[] {
  return links
    .filter((l) => l.active)
    .map((l) => ({ id: l.id, title: l.title, url: l.url, type: l.type, data: l.data }));
}
