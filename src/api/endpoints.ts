export const ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    LOGOUT: "/auth/logout",
    REFRESH: "/auth/refresh",
    FORGOT_PASSWORD: "/auth/forgot-password",
    RESET_PASSWORD: "/auth/reset-password",
    VERIFY_EMAIL: "/auth/verify-email",
    VERIFY_OTP: "/auth/verify-otp",
    RESEND_OTP: "/auth/resend-otp",
    ME: "/auth/me",
    OAUTH: (provider: string) => `/auth/oauth/${provider}`,
  },
  REPOSITORIES: {
    BASE: "/repositories",
    SEARCH: "/repositories/search",
    BY_ID: (id: string) => `/repositories/${id}`,
    TREE: (id: string) => `/repositories/${id}/tree`,
    ARCHITECTURE: (id: string) => `/repositories/${id}/architecture`,
    DEPENDENCIES: (id: string) => `/repositories/${id}/dependencies`,
    SECURITY: (id: string) => `/repositories/${id}/security`,
    METRICS: (id: string) => `/repositories/${id}/metrics`,
    FAVORITE: (id: string) => `/repositories/${id}/favorite`,
    PIN: (id: string) => `/repositories/${id}/pin`,
    PROCESS: (id: string) => `/repositories/${id}/process`,
    EXPORT: (id: string) => `/repositories/${id}/export`,
  },
  CHAT: {
    CONVERSATIONS: "/chat/conversations",
    CONVERSATION_BY_ID: (id: string) => `/chat/conversations/${id}`,
    MESSAGES: (conversationId: string) =>
      `/chat/conversations/${conversationId}/messages`,
    STREAM: (conversationId: string) => `/chat/conversations/${conversationId}/stream`,
    REGENERATE: (conversationId: string, messageId: string) =>
      `/chat/conversations/${conversationId}/messages/${messageId}/regenerate`,
  },
  USER: {
    PROFILE: "/user/profile",
    AVATAR: "/user/avatar",
    CHANGE_PASSWORD: "/user/change-password",
    SESSIONS: "/user/sessions",
  },
  SETTINGS: {
    BASE: "/settings",
  },
  NOTIFICATIONS: {
    BASE: "/notifications",
    READ: (id: string) => `/notifications/${id}/read`,
    READ_ALL: "/notifications/read-all",
  },
  BILLING: {
    PLANS: "/billing/plans",
    SUBSCRIPTION: "/billing/subscription",
  },
  ANALYTICS: "/analytics",
} as const;
