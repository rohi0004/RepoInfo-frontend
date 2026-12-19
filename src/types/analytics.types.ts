export interface UsagePoint {
  date: string;
  repositoriesAnalyzed: number;
  chatMessagesSent: number;
  aiTokensUsed: number;
  aiCostUsd: number;
  apiRequests: number;
}

export interface AnalyticsSummary {
  totalRepositories: number;
  totalChats: number;
  totalMessages: number;
  totalTokens: number;
  totalCostUsd: number;
  periodStart: string;
  periodEnd: string;
  series: UsagePoint[];
}
