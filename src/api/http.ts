import type { AxiosRequestConfig } from "axios";
import { apiClient } from "./client";

type ApiEnvelope<T> = { success: boolean; data: T; message?: string };

function unwrap<T>(payload: ApiEnvelope<T> | T): T {
  if (
    payload &&
    typeof payload === "object" &&
    "success" in (payload as Record<string, unknown>) &&
    "data" in (payload as Record<string, unknown>)
  ) {
    return (payload as ApiEnvelope<T>).data;
  }
  return payload as T;
}

export const http = {
  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const res = await apiClient.get<ApiEnvelope<T>>(url, config);
    return unwrap<T>(res.data);
  },
  async post<T, B = unknown>(
    url: string,
    body?: B,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const res = await apiClient.post<ApiEnvelope<T>>(url, body, config);
    return unwrap<T>(res.data);
  },
  async put<T, B = unknown>(
    url: string,
    body?: B,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const res = await apiClient.put<ApiEnvelope<T>>(url, body, config);
    return unwrap<T>(res.data);
  },
  async patch<T, B = unknown>(
    url: string,
    body?: B,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const res = await apiClient.patch<ApiEnvelope<T>>(url, body, config);
    return unwrap<T>(res.data);
  },
  async delete<T = void>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const res = await apiClient.delete<ApiEnvelope<T>>(url, config);
    return unwrap<T>(res.data);
  },
};
