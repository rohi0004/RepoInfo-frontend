import { apiClient } from "@/api/client";
import { http } from "@/api/http";
import { ENDPOINTS } from "@/api/endpoints";
import type { ProfileFormValues } from "@/utils/validation";
import type { User } from "@/types";

interface SessionSummary {
  id: string;
  device: string;
  location: string;
  lastActive: string;
  current: boolean;
}

interface BackendSession {
  id: string;
  device: string | null;
  ipAddress: string | null;
  location: string | null;
  isCurrent: boolean;
  lastActiveAt: string;
  createdAt: string;
}

export const userService = {
  async getProfile(): Promise<User> {
    return http.get<User>(ENDPOINTS.USER.PROFILE);
  },

  async updateProfile(payload: ProfileFormValues): Promise<User> {
    return http.patch<User, ProfileFormValues>(ENDPOINTS.USER.PROFILE, payload);
  },

  async updateAvatar(file: File): Promise<User> {
    const form = new FormData();
    form.append("file", file);
    const res = await apiClient.post<{ success: boolean; data: User }>(
      ENDPOINTS.USER.AVATAR,
      form,
      { headers: { "Content-Type": "multipart/form-data" } },
    );
    return res.data.data;
  },

  async changePassword(
    currentPassword: string,
    newPassword: string,
  ): Promise<{ message: string }> {
    return http.post<
      { message: string },
      { currentPassword: string; newPassword: string }
    >(ENDPOINTS.USER.CHANGE_PASSWORD, { currentPassword, newPassword });
  },

  async getSessions(): Promise<SessionSummary[]> {
    const sessions = await http.get<BackendSession[]>(ENDPOINTS.USER.SESSIONS);
    return sessions.map((s) => ({
      id: s.id,
      device: s.device ?? "Unknown device",
      location: s.location ?? s.ipAddress ?? "Unknown location",
      lastActive: s.lastActiveAt,
      current: s.isCurrent,
    }));
  },

  async revokeSession(id: string): Promise<void> {
    await http.delete(`${ENDPOINTS.USER.SESSIONS}/${id}`);
  },
};
