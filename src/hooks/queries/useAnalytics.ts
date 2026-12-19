import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants";
import { analyticsService } from "@/services";

export function useAnalytics(days: number) {
  return useQuery({
    queryKey: [QUERY_KEYS.ANALYTICS, days],
    queryFn: () => analyticsService.getSummary(days),
  });
}
