import { http } from "@/api/http";
import { ENDPOINTS } from "@/api/endpoints";
import type {
  ArchitectureOverview,
  DependencyGraph,
  FileTreeNode,
  PaginatedResponse,
  Repository,
  RepositoryMetrics,
  SecurityReport,
} from "@/types";

interface ExportResponse {
  id: string;
  status: string;
  format: "markdown" | "pdf" | "json";
  downloadUrl: string | null;
  expiresAt: string | null;
  createdAt: string;
}

export const repositoryService = {
  async list(): Promise<Repository[]> {
    const page = await http.get<PaginatedResponse<Repository>>(
      ENDPOINTS.REPOSITORIES.BASE,
      { params: { pageSize: 100 } },
    );
    return page.items;
  },

  async paginated(
    page: number,
    pageSize: number,
  ): Promise<PaginatedResponse<Repository>> {
    return http.get<PaginatedResponse<Repository>>(ENDPOINTS.REPOSITORIES.BASE, {
      params: { page, pageSize },
    });
  },

  async search(query: string): Promise<Repository[]> {
    if (!query.trim()) return [];
    return http.get<Repository[]>(ENDPOINTS.REPOSITORIES.SEARCH, {
      params: { q: query, limit: 20 },
    });
  },

  async getById(id: string): Promise<Repository> {
    return http.get<Repository>(ENDPOINTS.REPOSITORIES.BY_ID(id));
  },

  async addFromUrl(url: string): Promise<Repository> {
    return http.post<Repository, { url: string }>(ENDPOINTS.REPOSITORIES.BASE, { url });
  },

  async getProcessingStatus(id: string): Promise<Repository> {
    return http.get<Repository>(ENDPOINTS.REPOSITORIES.BY_ID(id));
  },

  async getTree(id: string): Promise<FileTreeNode[]> {
    return http.get<FileTreeNode[]>(ENDPOINTS.REPOSITORIES.TREE(id));
  },

  async getArchitecture(id: string): Promise<ArchitectureOverview> {
    return http.get<ArchitectureOverview>(ENDPOINTS.REPOSITORIES.ARCHITECTURE(id));
  },

  async getDependencyGraph(id: string): Promise<DependencyGraph> {
    return http.get<DependencyGraph>(ENDPOINTS.REPOSITORIES.DEPENDENCIES(id));
  },

  async getSecurityReport(id: string): Promise<SecurityReport> {
    return http.get<SecurityReport>(ENDPOINTS.REPOSITORIES.SECURITY(id));
  },

  async getMetrics(id: string): Promise<RepositoryMetrics> {
    return http.get<RepositoryMetrics>(ENDPOINTS.REPOSITORIES.METRICS(id));
  },

  async toggleFavorite(id: string): Promise<Repository> {
    return http.post<Repository>(ENDPOINTS.REPOSITORIES.FAVORITE(id));
  },

  async togglePin(id: string): Promise<Repository> {
    return http.post<Repository>(ENDPOINTS.REPOSITORIES.PIN(id));
  },

  async reprocess(id: string): Promise<Repository> {
    return http.post<Repository>(ENDPOINTS.REPOSITORIES.PROCESS(id));
  },

  async delete(id: string): Promise<void> {
    await http.delete(ENDPOINTS.REPOSITORIES.BY_ID(id));
  },

  async exportReport(
    id: string,
    format: "markdown" | "pdf" | "json",
  ): Promise<{ url: string }> {
    const job = await http.post<ExportResponse, { format: string }>(
      ENDPOINTS.REPOSITORIES.EXPORT(id),
      { format },
    );
    return { url: job.downloadUrl ?? "" };
  },
};
