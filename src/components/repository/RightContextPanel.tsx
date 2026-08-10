import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { X } from "lucide-react";
import {
  useArchitectureOverview,
  useDependencyGraph,
  useRepository,
  useSecurityReport,
} from "@/hooks/queries";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { rightPanelToggled } from "@/store/slices/uiSlice";
import { useWorkspace } from "@/contexts/WorkspaceContext";
import { Button, ProgressBar, StatusBadge } from "@/components/ui";
import { formatNumberCompact, truncate } from "@/lib/format";
import { buildRoute, ROUTES } from "@/constants";

interface RightContextPanelProps {
  repositoryId: string;
}

const KNOWN_TABS: { segment: string; label: string }[] = [
  { segment: "explorer", label: "Explorer" },
  { segment: "architecture", label: "Architecture" },
  { segment: "dependencies", label: "Dependencies" },
  { segment: "security", label: "Security" },
  { segment: "metrics", label: "Metrics" },
];

function currentContextLabel(pathname: string): string {
  const matchedTab = KNOWN_TABS.find((tab) => pathname.endsWith(`/${tab.segment}`));
  return `Viewing: ${matchedTab?.label ?? "Overview"}`;
}

function ContextBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-bg-surface p-3">
      <h3 className="mb-2 text-xs font-medium uppercase tracking-wide text-text-tertiary">
        {title}
      </h3>
      {children}
    </div>
  );
}

export function RightContextPanel({ repositoryId }: RightContextPanelProps) {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const { selectedFilePaths } = useWorkspace();
  const { data: repository } = useRepository(repositoryId);
  const { data: architecture } = useArchitectureOverview(repositoryId);
  const { data: securityReport } = useSecurityReport(repositoryId);
  const { data: dependencyGraph } = useDependencyGraph(repositoryId);
  const tokenUsage = useAppSelector((state) => state.chat.tokenUsage);

  const architectureHref = `${buildRoute(ROUTES.WORKSPACE, { repoId: repositoryId })}/architecture`;
  const securityHref = `${buildRoute(ROUTES.WORKSPACE, { repoId: repositoryId })}/security`;

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <h2 className="text-sm font-semibold text-text-primary">Context</h2>
        <button
          type="button"
          aria-label="Collapse panel"
          onClick={() => dispatch(rightPanelToggled())}
          className="rounded-md p-1 text-text-tertiary transition-colors hover:bg-bg-card hover:text-text-primary"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="h-full space-y-4 overflow-y-auto p-4">
        <ContextBlock title="Repository Summary">
          {repository ? (
            <div className="space-y-1 text-sm">
              <p className="font-medium text-text-primary">{repository.name}</p>
              <p className="text-xs text-text-secondary">
                {repository.description ?? "No description provided."}
              </p>
              {repository.primaryLanguage && (
                <p className="text-xs text-text-tertiary">{repository.primaryLanguage}</p>
              )}
            </div>
          ) : (
            <p className="text-xs text-text-tertiary">Loading…</p>
          )}
        </ContextBlock>

        <ContextBlock title="Selected Files">
          {selectedFilePaths.length > 0 ? (
            <ul className="space-y-1">
              {selectedFilePaths.map((path) => (
                <li key={path} className="truncate font-mono text-xs text-text-secondary">
                  {path}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-text-tertiary">No files selected</p>
          )}
        </ContextBlock>

        <ContextBlock title="Current Context">
          <p className="text-sm text-text-primary">
            {currentContextLabel(location.pathname)}
          </p>
        </ContextBlock>

        <ContextBlock title="Repository Statistics">
          {repository ? (
            <dl className="space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <dt className="text-text-secondary">Files</dt>
                <dd className="text-text-primary">
                  {formatNumberCompact(repository.fileCount)}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-text-secondary">Lines</dt>
                <dd className="text-text-primary">
                  {formatNumberCompact(repository.totalLines)}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-text-secondary">Contributors</dt>
                <dd className="text-text-primary">
                  {formatNumberCompact(repository.contributorsCount)}
                </dd>
              </div>
            </dl>
          ) : (
            <p className="text-xs text-text-tertiary">Loading…</p>
          )}
        </ContextBlock>

        <ContextBlock title="Token Usage">
          <ProgressBar value={tokenUsage.used} max={tokenUsage.limit} showLabel />
          <p className="mt-1 text-xs text-text-secondary">
            {formatNumberCompact(tokenUsage.used)} /{" "}
            {formatNumberCompact(tokenUsage.limit)} tokens this session
          </p>
        </ContextBlock>

        <ContextBlock title="Architecture Summary">
          <p className="text-xs text-text-secondary">
            {truncate(architecture?.summary ?? "Not analyzed yet.", 140)}
          </p>
        </ContextBlock>

        <ContextBlock title="Security Summary">
          {securityReport ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-medium text-text-primary">
                Score: {securityReport.score}
              </span>
              <StatusBadge status="critical" />
              <span className="text-xs text-text-secondary">
                {securityReport.summary.critical}
              </span>
              <StatusBadge status="high" />
              <span className="text-xs text-text-secondary">
                {securityReport.summary.high}
              </span>
            </div>
          ) : (
            <p className="text-xs text-text-tertiary">Loading…</p>
          )}
        </ContextBlock>

        <ContextBlock title="Dependency Count">
          <p className="text-sm text-text-primary">
            {dependencyGraph?.nodes.length ?? 0} dependencies
          </p>
        </ContextBlock>

        <ContextBlock title="Quick Actions">
          <div className="flex flex-wrap gap-2">
            <Link to={architectureHref}>
              <Button variant="outline" size="sm">
                View architecture
              </Button>
            </Link>
            <Link to={securityHref}>
              <Button variant="outline" size="sm">
                View security
              </Button>
            </Link>
          </div>
        </ContextBlock>
      </div>
    </div>
  );
}
