export type RepositoryVisibility = "public" | "private" | "internal";

export type ProcessingStage =
  | "queued"
  | "cloning"
  | "indexing"
  | "analyzing_structure"
  | "analyzing_dependencies"
  | "analyzing_security"
  | "generating_embeddings"
  | "building_graph"
  | "completed"
  | "failed";

export interface ProcessingStep {
  stage: ProcessingStage;
  label: string;
  status: "pending" | "in_progress" | "completed" | "failed";
  progress: number;
  detail?: string;
  startedAt?: string;
  completedAt?: string;
}

export interface RepositoryOwner {
  login: string;
  avatarUrl: string;
  type: "user" | "organization";
}

export interface RepositoryLanguageStat {
  language: string;
  percentage: number;
  color: string;
  bytes: number;
}

export interface Repository {
  id: string;
  owner: RepositoryOwner;
  name: string;
  fullName: string;
  description: string | null;
  url: string;
  defaultBranch: string;
  visibility: RepositoryVisibility;
  stars: number;
  forks: number;
  watchers: number;
  openIssues: number;
  primaryLanguage: string | null;
  languages: RepositoryLanguageStat[];
  sizeKb: number;
  license: string | null;
  topics: string[];
  createdAt: string;
  updatedAt: string;
  pushedAt: string;
  isFavorite: boolean;
  isPinned: boolean;
  processingStage: ProcessingStage;
  processingSteps: ProcessingStep[];
  lastAnalyzedAt: string | null;
  fileCount: number;
  totalLines: number;
  contributorsCount: number;
  commitCount: number;
}

export interface FileTreeNode {
  id: string;
  name: string;
  path: string;
  type: "file" | "directory";
  language?: string;
  sizeBytes?: number;
  children?: FileTreeNode[];
}

export interface DependencyNode {
  id: string;
  label: string;
  version?: string;
  type: "internal" | "external" | "dev";
  vulnerable?: boolean;
}

export interface DependencyEdge {
  source: string;
  target: string;
}

export interface DependencyGraph {
  nodes: DependencyNode[];
  edges: DependencyEdge[];
}

export type SecuritySeverity = "critical" | "high" | "medium" | "low" | "info";

export interface SecurityFinding {
  id: string;
  title: string;
  severity: SecuritySeverity;
  description: string;
  filePath: string;
  line: number;
  cwe?: string;
  recommendation: string;
  detectedAt: string;
}

export interface SecurityReport {
  score: number;
  findings: SecurityFinding[];
  summary: Record<SecuritySeverity, number>;
  lastScannedAt: string;
}

export interface ArchitectureLayer {
  id: string;
  name: string;
  description: string;
  components: string[];
}

export interface ArchitectureOverview {
  pattern: string;
  layers: ArchitectureLayer[];
  entryPoints: string[];
  summary: string;
}

export interface RepositoryMetrics {
  maintainabilityIndex: number;
  cyclomaticComplexity: number;
  testCoverage: number | null;
  technicalDebtHours: number;
  duplicatedLinesPercent: number;
  codeSmells: number;
  bugs: number;
  linesOfCode: number;
}

export interface RepositoryState {
  items: Record<string, Repository>;
  recentIds: string[];
  pinnedIds: string[];
  favoriteIds: string[];
  activeRepositoryId: string | null;
  searchQuery: string;
  searchResults: Repository[];
  isSearching: boolean;
}
