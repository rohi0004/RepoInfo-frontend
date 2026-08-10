import type {
  AppNotification,
  ChatConversation,
  ChatMessage,
  PricingPlan,
  Repository,
  SecurityFinding,
  User,
} from "@/types";

export const mockUser: User = {
  id: "user_1",
  email: "ada.lovelace@repoinfo.dev",
  username: "ada",
  displayName: "Ada Lovelace",
  avatarUrl: null,
  bio: "Building AI tools for developers. Compiler nerd, open source contributor.",
  plan: "pro",
  emailVerified: true,
  githubConnected: true,
  googleConnected: false,
  createdAt: "2024-11-02T09:00:00.000Z",
  twoFactorEnabled: false,
};

const now = "2026-08-06T12:00:00.000Z";

function repo(
  partial: Partial<Omit<Repository, "owner">> & {
    id: string;
    name: string;
    owner: string;
  },
): Repository {
  return {
    id: partial.id,
    owner: { login: partial.owner, avatarUrl: "", type: "organization" },
    name: partial.name,
    fullName: `${partial.owner}/${partial.name}`,
    description: partial.description ?? null,
    url: `https://github.com/${partial.owner}/${partial.name}`,
    defaultBranch: "main",
    visibility: "public",
    stars: partial.stars ?? 0,
    forks: partial.forks ?? 0,
    watchers: partial.watchers ?? 0,
    openIssues: partial.openIssues ?? 0,
    primaryLanguage: partial.primaryLanguage ?? "TypeScript",
    languages: partial.languages ?? [
      { language: "TypeScript", percentage: 68, color: "#3178C6", bytes: 812000 },
      { language: "JavaScript", percentage: 18, color: "#F1E05A", bytes: 214000 },
      { language: "CSS", percentage: 14, color: "#563D7C", bytes: 166000 },
    ],
    sizeKb: partial.sizeKb ?? 48210,
    license: partial.license ?? "MIT",
    topics: partial.topics ?? ["react", "typescript", "web"],
    createdAt: partial.createdAt ?? "2021-03-14T00:00:00.000Z",
    updatedAt: partial.updatedAt ?? now,
    pushedAt: partial.pushedAt ?? now,
    isFavorite: partial.isFavorite ?? false,
    isPinned: partial.isPinned ?? false,
    processingStage: partial.processingStage ?? "completed",
    processingSteps: partial.processingSteps ?? defaultProcessingSteps(),
    lastAnalyzedAt: partial.lastAnalyzedAt ?? now,
    fileCount: partial.fileCount ?? 1284,
    totalLines: partial.totalLines ?? 96421,
    contributorsCount: partial.contributorsCount ?? 142,
    commitCount: partial.commitCount ?? 8213,
  };
}

function defaultProcessingSteps() {
  const stages: Array<[string, string]> = [
    ["queued", "Queued for analysis"],
    ["cloning", "Cloning repository"],
    ["indexing", "Indexing files"],
    ["analyzing_structure", "Analyzing structure"],
    ["analyzing_dependencies", "Resolving dependencies"],
    ["analyzing_security", "Scanning for vulnerabilities"],
    ["generating_embeddings", "Generating embeddings"],
    ["building_graph", "Building knowledge graph"],
    ["completed", "Analysis complete"],
  ];
  return stages.map(([stage, label]) => ({
    stage: stage as Repository["processingStage"],
    label,
    status: "completed" as const,
    progress: 100,
  }));
}

export const mockRepositories: Repository[] = [
  repo({
    id: "repo_1",
    owner: "vercel",
    name: "next.js",
    description: "The React Framework for the Web",
    stars: 128000,
    forks: 27100,
    watchers: 1500,
    openIssues: 2450,
    isPinned: true,
    isFavorite: true,
    primaryLanguage: "JavaScript",
    fileCount: 4821,
    totalLines: 512340,
    contributorsCount: 3210,
  }),
  repo({
    id: "repo_2",
    owner: "facebook",
    name: "react",
    description: "The library for web and native user interfaces",
    stars: 231000,
    forks: 47200,
    watchers: 6700,
    openIssues: 980,
    isFavorite: true,
    primaryLanguage: "JavaScript",
  }),
  repo({
    id: "repo_3",
    owner: "microsoft",
    name: "TypeScript",
    description:
      "TypeScript is a superset of JavaScript that compiles to clean JavaScript output.",
    stars: 102000,
    forks: 12800,
    watchers: 2600,
    openIssues: 5600,
    primaryLanguage: "TypeScript",
    isPinned: true,
  }),
  repo({
    id: "repo_4",
    owner: "tailwindlabs",
    name: "tailwindcss",
    description: "A utility-first CSS framework for rapid UI development.",
    stars: 84000,
    forks: 4300,
    openIssues: 42,
    primaryLanguage: "CSS",
  }),
  repo({
    id: "repo_5",
    owner: "remix-run",
    name: "react-router",
    description: "Declarative routing for React",
    stars: 54000,
    forks: 9800,
    openIssues: 130,
    primaryLanguage: "TypeScript",
    processingStage: "analyzing_security",
    processingSteps: defaultProcessingSteps().map((step, i) =>
      i < 5
        ? step
        : {
            ...step,
            status: i === 5 ? "in_progress" : "pending",
            progress: i === 5 ? 40 : 0,
          },
    ),
    lastAnalyzedAt: null,
  }),
  repo({
    id: "repo_6",
    owner: "reduxjs",
    name: "redux-toolkit",
    description:
      "The official, opinionated, batteries-included toolset for efficient Redux development",
    stars: 10500,
    forks: 890,
    openIssues: 21,
    primaryLanguage: "TypeScript",
  }),
];

export const mockSecurityFindings: SecurityFinding[] = [
  {
    id: "sec_1",
    title: "Prototype pollution via merge utility",
    severity: "high",
    description:
      "A deeply nested object merge does not validate keys such as __proto__, allowing prototype pollution when merging untrusted input.",
    filePath: "src/utils/mergeDeep.ts",
    line: 42,
    cwe: "CWE-1321",
    recommendation: "Reject keys of __proto__, constructor, and prototype during merge.",
    detectedAt: now,
  },
  {
    id: "sec_2",
    title: "Outdated dependency with known CVE",
    severity: "critical",
    description:
      "axios@0.21.1 is affected by a server-side request forgery vulnerability.",
    filePath: "package.json",
    line: 34,
    cwe: "CWE-918",
    recommendation: "Upgrade axios to 1.6.0 or later.",
    detectedAt: now,
  },
  {
    id: "sec_3",
    title: "Insecure direct object reference",
    severity: "medium",
    description:
      "Endpoint does not verify that the requesting user owns the referenced resource.",
    filePath: "src/api/routes/repositories.ts",
    line: 118,
    cwe: "CWE-639",
    recommendation: "Verify resource ownership before returning data.",
    detectedAt: now,
  },
  {
    id: "sec_4",
    title: "Missing rate limiting on auth endpoint",
    severity: "low",
    description:
      "The login endpoint has no rate limiting, making brute-force attacks feasible.",
    filePath: "src/api/routes/auth.ts",
    line: 21,
    recommendation: "Add rate limiting middleware to authentication endpoints.",
    detectedAt: now,
  },
  {
    id: "sec_5",
    title: "Verbose error messages",
    severity: "info",
    description: "Stack traces are returned to the client in error responses.",
    filePath: "src/middleware/errorHandler.ts",
    line: 9,
    recommendation: "Return generic error messages in production.",
    detectedAt: now,
  },
];

export const mockConversations: ChatConversation[] = [
  {
    id: "conv_1",
    repositoryId: "repo_1",
    title: "How does the router handle parallel routes?",
    isPinned: true,
    createdAt: "2026-08-01T10:00:00.000Z",
    updatedAt: "2026-08-05T14:30:00.000Z",
    messageCount: 6,
    lastMessagePreview:
      "Parallel routes let you render multiple pages in the same layout simultaneously...",
  },
  {
    id: "conv_2",
    repositoryId: "repo_1",
    title: "Explain the middleware execution order",
    isPinned: false,
    createdAt: "2026-07-28T09:00:00.000Z",
    updatedAt: "2026-07-28T09:12:00.000Z",
    messageCount: 4,
    lastMessagePreview: "Middleware runs before the request reaches route handlers...",
  },
  {
    id: "conv_3",
    repositoryId: "repo_2",
    title: "What's new in the concurrent renderer?",
    isPinned: false,
    createdAt: "2026-07-20T09:00:00.000Z",
    updatedAt: "2026-07-20T09:20:00.000Z",
    messageCount: 8,
    lastMessagePreview:
      "The concurrent renderer allows React to interrupt rendering work...",
  },
];

export const mockMessages: Record<string, ChatMessage[]> = {
  conv_1: [
    {
      id: "msg_1",
      conversationId: "conv_1",
      role: "user",
      content: "How does the router handle parallel routes?",
      status: "complete",
      createdAt: "2026-08-01T10:00:00.000Z",
    },
    {
      id: "msg_2",
      conversationId: "conv_1",
      role: "assistant",
      content:
        "Parallel routes let you render multiple pages in the same layout simultaneously, using named slots defined with the `@folder` convention.\n\n```tsx\napp/\n  @analytics/\n    page.tsx\n  @team/\n    page.tsx\n  layout.tsx\n```\n\nIn `layout.tsx`, each slot is passed as a prop:\n\n```tsx\nexport default function Layout({ children, analytics, team }) {\n  return (\n    <>\n      {children}\n      {analytics}\n      {team}\n    </>\n  );\n}\n```\n\nThis is useful for dashboards where independent sections load and stream separately.",
      status: "complete",
      createdAt: "2026-08-01T10:00:05.000Z",
      references: [
        { filePath: "packages/next/src/server/render.tsx", startLine: 210, endLine: 260 },
      ],
      tokensUsed: 412,
    },
  ],
};

export const mockNotifications: AppNotification[] = [
  {
    id: "notif_1",
    category: "repository",
    title: "Analysis complete",
    message: "vercel/next.js has finished processing and is ready to explore.",
    read: false,
    createdAt: "2026-08-06T09:00:00.000Z",
    actionUrl: "/workspace/repo_1",
  },
  {
    id: "notif_2",
    category: "security",
    title: "Critical vulnerability detected",
    message: "A critical severity finding was detected in reduxjs/redux-toolkit.",
    read: false,
    createdAt: "2026-08-05T16:20:00.000Z",
    actionUrl: "/repository/repo_6",
  },
  {
    id: "notif_3",
    category: "billing",
    title: "Your invoice is ready",
    message: "Your August invoice for the Pro plan is available.",
    read: true,
    createdAt: "2026-08-01T08:00:00.000Z",
    actionUrl: "/subscription",
  },
  {
    id: "notif_4",
    category: "chat",
    title: "Weekly digest",
    message: "You had 12 conversations across 4 repositories this week.",
    read: true,
    createdAt: "2026-07-30T08:00:00.000Z",
  },
];

export const mockPricingPlans: PricingPlan[] = [
  {
    id: "plan_free",
    name: "Free",
    price: 0,
    billingPeriod: "monthly",
    description: "For individuals exploring public repositories.",
    highlighted: false,
    ctaLabel: "Current plan",
    features: [
      { label: "3 repositories", included: true },
      { label: "100 AI messages / month", included: true },
      { label: "Public repositories only", included: true },
      { label: "Security scanning", included: false },
      { label: "Priority support", included: false },
    ],
  },
  {
    id: "plan_pro",
    name: "Pro",
    price: 24,
    billingPeriod: "monthly",
    description: "For professional developers who ship fast.",
    highlighted: true,
    ctaLabel: "Upgrade to Pro",
    features: [
      { label: "Unlimited repositories", included: true },
      { label: "2,000 AI messages / month", included: true },
      { label: "Private repositories", included: true },
      { label: "Security scanning", included: true },
      { label: "Priority support", included: false },
    ],
  },
  {
    id: "plan_team",
    name: "Team",
    price: 79,
    billingPeriod: "monthly",
    description: "For teams collaborating on shared codebases.",
    highlighted: false,
    ctaLabel: "Upgrade to Team",
    features: [
      { label: "Unlimited repositories", included: true },
      { label: "Unlimited AI messages", included: true },
      { label: "Private repositories", included: true },
      { label: "Security scanning", included: true },
      { label: "Priority support", included: true },
    ],
  },
  {
    id: "plan_enterprise",
    name: "Enterprise",
    price: 0,
    billingPeriod: "monthly",
    description: "Custom deployments, SSO, and dedicated support.",
    highlighted: false,
    ctaLabel: "Contact sales",
    features: [
      { label: "Everything in Team", included: true },
      { label: "SSO & SCIM", included: true },
      { label: "Self-hosted option", included: true },
      { label: "Dedicated support engineer", included: true },
      { label: "Custom SLAs", included: true },
    ],
  },
];
