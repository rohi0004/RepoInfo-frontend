import axios, {
  type AxiosError,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
} from "axios";
import { ENV, STORAGE_KEYS } from "@/constants";
import { storage } from "@/utils";
import type { ApiError, AuthTokens } from "@/types";

let accessToken: string | null =
  storage.get(STORAGE_KEYS.ACCESS_TOKEN, "" as string) || null;
let refreshToken: string | null =
  storage.get(STORAGE_KEYS.REFRESH_TOKEN, "" as string) || null;

type UnauthorizedHandler = () => void;
let onUnauthorized: UnauthorizedHandler | null = null;

export function setAuthTokens(tokens: AuthTokens | null): void {
  if (!tokens) {
    accessToken = null;
    refreshToken = null;
    storage.remove(STORAGE_KEYS.ACCESS_TOKEN);
    storage.remove(STORAGE_KEYS.REFRESH_TOKEN);
    return;
  }
  accessToken = tokens.accessToken;
  refreshToken = tokens.refreshToken;
  storage.set(STORAGE_KEYS.ACCESS_TOKEN, tokens.accessToken);
  storage.set(STORAGE_KEYS.REFRESH_TOKEN, tokens.refreshToken);
}

export function getAccessToken(): string | null {
  return accessToken;
}

export function registerUnauthorizedHandler(handler: UnauthorizedHandler): void {
  onUnauthorized = handler;
}

export const apiClient = axios.create({
  baseURL: ENV.API_BASE_URL,
  timeout: ENV.API_TIMEOUT,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  if (accessToken) {
    config.headers.set("Authorization", `Bearer ${accessToken}`);
  }
  return config;
});

let refreshPromise: Promise<string | null> | null = null;

async function refreshAccessToken(): Promise<string | null> {
  if (!refreshToken) return null;

  if (!refreshPromise) {
    refreshPromise = axios
      .post<{ data: AuthTokens }>(`${ENV.API_BASE_URL}/auth/refresh`, {
        refreshToken,
      })
      .then((response) => {
        const tokens = response.data.data;
        setAuthTokens(tokens);
        return tokens.accessToken;
      })
      .catch(() => {
        setAuthTokens(null);
        onUnauthorized?.();
        return null;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ApiError>) => {
    const originalRequest = error.config as
      (AxiosRequestConfig & { _retry?: boolean }) | undefined;

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !originalRequest.url?.includes("/auth/refresh")
    ) {
      originalRequest._retry = true;
      const newToken = await refreshAccessToken();
      if (newToken) {
        originalRequest.headers = {
          ...originalRequest.headers,
          Authorization: `Bearer ${newToken}`,
        };
        return apiClient(originalRequest);
      }
    }

    const normalizedError: ApiError = {
      success: false,
      message: error.response?.data?.message ?? error.message ?? "Something went wrong",
      code: error.response?.data?.code ?? "UNKNOWN_ERROR",
      errors: error.response?.data?.errors,
      statusCode: error.response?.status ?? 500,
    };

    return Promise.reject(normalizedError);
  },
);
