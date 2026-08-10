import { NavLink, useLocation } from "react-router-dom";
import {
  FolderTree,
  Gauge,
  GitBranch,
  LayoutDashboard,
  Network,
  ShieldAlert,
} from "lucide-react";
import { useRepository, useRepositoryTree } from "@/hooks/queries";
import { SkeletonText } from "@/components/ui";
import { formatNumberCompact } from "@/lib/format";
import { cn } from "@/lib/cn";
import { FileTreeView } from "./FileTreeView";

const NAV_ITEMS = [
  { to: ".", label: "Overview", end: true, icon: LayoutDashboard },
  { to: "explorer", label: "Explorer", icon: FolderTree },
  { to: "architecture", label: "Architecture", icon: Network },
  { to: "dependencies", label: "Dependencies", icon: GitBranch },
  { to: "security", label: "Security", icon: ShieldAlert },
  { to: "metrics", label: "Metrics", icon: Gauge },
];

interface WorkspaceSidebarProps {
  repositoryId: string;
}

export function WorkspaceSidebar({ repositoryId }: WorkspaceSidebarProps) {
  const location = useLocation();
  const isExplorerTab = location.pathname.endsWith("/explorer");
  const { data: repository } = useRepository(repositoryId);
  const { data: tree, isLoading: isTreeLoading } = useRepositoryTree(
    isExplorerTab ? repositoryId : undefined,
  );

  return (
    <div className="h-full overflow-y-auto p-2">
      <nav className="space-y-0.5">
        {NAV_ITEMS.map(({ to, label, end, icon: Icon }) => (
          <NavLink
            key={label}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-2 rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-accent-muted text-accent"
                  : "text-text-secondary hover:bg-bg-card hover:text-text-primary",
              )
            }
          >
            <Icon className="h-4 w-4 shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-4 border-t border-border pt-3">
        {isExplorerTab ? (
          isTreeLoading || !tree ? (
            <SkeletonText lines={6} className="px-2" />
          ) : (
            <FileTreeView nodes={tree} />
          )
        ) : (
          repository && (
            <div className="space-y-2 px-2">
              <p className="text-xs font-medium uppercase tracking-wide text-text-tertiary">
                Repository summary
              </p>
              <dl className="space-y-1.5 text-xs">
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
                <div className="flex items-center justify-between">
                  <dt className="text-text-secondary">Commits</dt>
                  <dd className="text-text-primary">
                    {formatNumberCompact(repository.commitCount)}
                  </dd>
                </div>
              </dl>
            </div>
          )
        )}
      </div>
    </div>
  );
}
