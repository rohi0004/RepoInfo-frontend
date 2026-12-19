import { ENDPOINTS } from "@/api/endpoints";
import { http } from "@/api/http";
import type { AnalyticsSummary } from "@/types";

export const analyticsService = {
  async getSummary(days: number): Promise<AnalyticsSummary> {
    return http.get<AnalyticsSummary>(ENDPOINTS.ANALYTICS, { params: { days } });
  },
};
