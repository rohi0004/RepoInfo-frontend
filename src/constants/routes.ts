export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: "/reset-password",
  VERIFY_EMAIL: "/verify-email",
  VERIFY_OTP: "/verify-otp",
  OAUTH_CALLBACK: "/auth/oauth-callback",

  DASHBOARD: "/dashboard",
  SEARCH: "/search",
  PROCESSING: "/processing/:repoId",
  WORKSPACE: "/workspace/:repoId",
  WORKSPACE_CHAT: "/workspace/:repoId/chat/:conversationId?",
  EXPLORER: "/workspace/:repoId/explorer",
  REPOSITORY_DETAILS: "/repository/:repoId",
  CHAT_HISTORY: "/chat-history",
  SAVED: "/saved",
  FAVORITES: "/favorites",
  ANALYTICS: "/analytics",
  PRICING: "/pricing",
  SUBSCRIPTION: "/subscription",
  NOTIFICATIONS: "/notifications",
  PROFILE: "/profile",
  SETTINGS: "/settings",

  NOT_FOUND: "/404",
  SERVER_ERROR: "/500",
} as const;

export function buildRoute(
  route: string,
  params: Record<string, string | undefined>,
): string {
  let path = route;
  for (const [key, value] of Object.entries(params)) {
    path = path.replace(`:${key}?`, value ?? "");
    path = path.replace(`:${key}`, value ?? "");
  }
  return path.replace(/\/+$/, "") || "/";
}
