import type { AIProvider } from "@/types";

export const AI_PROVIDER_OPTIONS: { value: AIProvider; label: string }[] = [
  { value: "openai", label: "OpenAI" },
  { value: "claude", label: "Claude" },
  { value: "gemini", label: "Gemini" },
  { value: "openrouter", label: "OpenRouter" },
  { value: "ollama", label: "Ollama" },
];

export const STORAGE_KEYS = {
  ACCESS_TOKEN: "repoinfo_access_token",
  REFRESH_TOKEN: "repoinfo_refresh_token",
  REMEMBER_ME: "repoinfo_remember_me",
  ROOT_PERSIST: "repoinfo_root",
} as const;

export const QUERY_KEYS = {
  REPOSITORIES: "repositories",
  REPOSITORY: "repository",
  REPOSITORY_TREE: "repository-tree",
  DEPENDENCY_GRAPH: "dependency-graph",
  SECURITY_REPORT: "security-report",
  ARCHITECTURE: "architecture",
  METRICS: "metrics",
  CONVERSATIONS: "conversations",
  MESSAGES: "messages",
  ANALYTICS: "analytics",
  USER: "user",
  NOTIFICATIONS: "notifications",
} as const;

export const PAGE_SIZE_DEFAULT = 20;
export const TOAST_DURATION_MS = 4000;
export const CHAT_PANEL_MIN_WIDTH = 320;
export const CHAT_PANEL_DEFAULT_WIDTH = 420;
export const DEBOUNCE_SEARCH_MS = 350;

export const SEVERITY_ORDER = ["critical", "high", "medium", "low", "info"] as const;

export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#F1E05A",
  Python: "#3572A5",
  Go: "#00ADD8",
  Rust: "#DEA584",
  Java: "#B07219",
  Ruby: "#701516",
  PHP: "#4F5D95",
  "C++": "#F34B7D",
  C: "#555555",
  "C#": "#178600",
  HTML: "#E34C26",
  CSS: "#563D7C",
  Shell: "#89E051",
  Vue: "#41B883",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
};
