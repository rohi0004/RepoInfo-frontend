import { http } from "@/api/http";
import { ENDPOINTS } from "@/api/endpoints";
import type { AppNotification, PaginatedResponse } from "@/types";

export const notificationService = {
  async list(): Promise<AppNotification[]> {
    const page = await http.get<PaginatedResponse<AppNotification>>(
      ENDPOINTS.NOTIFICATIONS.BASE,
      { params: { pageSize: 100 } },
    );
    return page.items;
  },

  async markAsRead(id: string): Promise<AppNotification> {
    return http.post<AppNotification>(ENDPOINTS.NOTIFICATIONS.READ(id));
  },

  async markAllAsRead(): Promise<void> {
    await http.post(ENDPOINTS.NOTIFICATIONS.READ_ALL);
  },
};
