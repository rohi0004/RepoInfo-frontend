export const ENV = {
  APP_NAME: import.meta.env.VITE_APP_NAME ?? "RepoInfo",
  APP_URL: import.meta.env.VITE_APP_URL ?? "http://localhost:5173",
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000/api/v1",
  API_TIMEOUT: Number(import.meta.env.VITE_API_TIMEOUT ?? 30000),
  ENABLE_MOCKS: import.meta.env.VITE_ENABLE_MOCKS !== "false",
  GITHUB_OAUTH_CLIENT_ID: import.meta.env.VITE_GITHUB_OAUTH_CLIENT_ID ?? "",
  GOOGLE_OAUTH_CLIENT_ID: import.meta.env.VITE_GOOGLE_OAUTH_CLIENT_ID ?? "",
  MAX_UPLOAD_SIZE_MB: Number(import.meta.env.VITE_MAX_UPLOAD_SIZE_MB ?? 25),
} as const;
