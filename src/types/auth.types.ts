export interface User {
  id: string;
  email: string;
  username: string;
  displayName: string;
  avatarUrl: string | null;
  bio: string | null;
  plan: "free" | "pro" | "team" | "enterprise";
  emailVerified: boolean;
  githubConnected: boolean;
  googleConnected: boolean;
  createdAt: string;
  twoFactorEnabled: boolean;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface RegisterPayload {
  displayName: string;
  username: string;
  email: string;
  password: string;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  token: string;
  password: string;
}

export interface VerifyEmailPayload {
  token: string;
}

export interface VerifyOtpPayload {
  email: string;
  otp: string;
}

export interface AuthState {
  user: User | null;
  tokens: AuthTokens | null;
  status: "idle" | "loading" | "authenticated" | "unauthenticated" | "error";
  error: string | null;
  pendingEmail: string | null;
}

export type OAuthProvider = "github" | "google";
