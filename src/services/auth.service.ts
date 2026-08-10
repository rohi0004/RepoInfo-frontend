import { http } from "@/api/http";
import { ENDPOINTS } from "@/api/endpoints";
import { STORAGE_KEYS } from "@/constants";
import { storage } from "@/utils";
import type {
  AuthTokens,
  ForgotPasswordPayload,
  LoginCredentials,
  OAuthProvider,
  RegisterPayload,
  ResetPasswordPayload,
  User,
  VerifyOtpPayload,
} from "@/types";

interface AuthResult {
  user: User;
  tokens: AuthTokens;
}

interface OAuthStartResponse {
  authorizationUrl: string;
  state: string;
  provider: OAuthProvider;
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResult> {
    return http.post<AuthResult, LoginCredentials>(ENDPOINTS.AUTH.LOGIN, credentials);
  },

  async register(payload: RegisterPayload): Promise<AuthResult> {
    return http.post<AuthResult, RegisterPayload>(ENDPOINTS.AUTH.REGISTER, payload);
  },

  async logout(): Promise<void> {
    const refreshToken = storage.get<string>(STORAGE_KEYS.REFRESH_TOKEN, "");
    if (!refreshToken) return;
    try {
      await http.post(ENDPOINTS.AUTH.LOGOUT, { refreshToken });
    } catch {
      /* server may already have revoked the session; ignore */
    }
  },

  async refresh(refreshToken: string): Promise<AuthTokens> {
    return http.post<AuthTokens, { refreshToken: string }>(ENDPOINTS.AUTH.REFRESH, {
      refreshToken,
    });
  },

  async me(): Promise<User> {
    return http.get<User>(ENDPOINTS.AUTH.ME);
  },

  async forgotPassword(payload: ForgotPasswordPayload): Promise<{ message: string }> {
    return http.post<{ message: string }, ForgotPasswordPayload>(
      ENDPOINTS.AUTH.FORGOT_PASSWORD,
      payload,
    );
  },

  async resetPassword(payload: ResetPasswordPayload): Promise<{ message: string }> {
    return http.post<{ message: string }, ResetPasswordPayload>(
      ENDPOINTS.AUTH.RESET_PASSWORD,
      payload,
    );
  },

  async verifyEmail(token: string): Promise<{ message: string }> {
    return http.post<{ message: string }, { token: string }>(
      ENDPOINTS.AUTH.VERIFY_EMAIL,
      { token },
    );
  },

  async verifyOtp(payload: VerifyOtpPayload): Promise<AuthResult> {
    return http.post<AuthResult, VerifyOtpPayload>(ENDPOINTS.AUTH.VERIFY_OTP, payload);
  },

  async resendOtp(email: string): Promise<{ message: string }> {
    return http.post<{ message: string }, { email: string }>(
      ENDPOINTS.AUTH.RESEND_OTP,
      { email },
    );
  },

  /**
   * Kicks off an OAuth flow. The backend responds with an authorization URL
   * that we redirect to. After the provider callback, the backend redirects
   * back to `/auth/oauth-callback` with tokens in the query string, which the
   * OAuthCallbackPage picks up. This never resolves in the current tab.
   */
  async oauthLogin(provider: OAuthProvider): Promise<AuthResult> {
    const start = await http.get<OAuthStartResponse>(ENDPOINTS.AUTH.OAUTH(provider));
    window.location.assign(start.authorizationUrl);
    return new Promise<AuthResult>(() => {
      /* redirect in progress; promise intentionally never resolves. */
    });
  },
};
