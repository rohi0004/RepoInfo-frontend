import { NavLink } from "react-router-dom";
import { Download, GitFork, Pin, Share2, Star } from "lucide-react";
import { useRepository, useToggleFavorite, useTogglePin } from "@/hooks/queries";
import {
  Badge,
  Breadcrumb,
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  SkeletonText,
} from "@/components/ui";
import { notify } from "@/components/feedback";
import { repositoryService } from "@/services";
import { formatNumberCompact } from "@/lib/format";
import { ROUTES } from "@/constants";
import { cn } from "@/lib/cn";

const TABS: { to: string; label: string; end?: boolean }[] = [
  { to: ".", label: "Overview", end: true },
  { to: "explorer", label: "Explorer" },
  { to: "architecture", label: "Architecture" },
  { to: "dependencies", label: "Dependencies" },
  { to: "security", label: "Security" },
  { to: "metrics", label: "Metrics" },
];

const EXPORT_FORMATS: {
  format: "markdown" | "pdf" | "json";
  label: string;
  extension: string;
}[] = [
  { format: "markdown", label: "Markdown", extension: "md" },
  { format: "pdf", label: "PDF", extension: "pdf" },
  { format: "json", label: "JSON", extension: "json" },
];

interface WorkspaceHeaderProps {
  repositoryId: string;
}

export function WorkspaceHeader({ repositoryId }: WorkspaceHeaderProps) {
  const { data: repository, isLoading } = useRepository(repositoryId);
  const toggleFavorite = useToggleFavorite();
  const togglePin = useTogglePin();

  const handleExport = async (format: "markdown" | "pdf" | "json", extension: string) => {
    const { url } = await repositoryService.exportReport(repositoryId, format);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${repository?.name ?? "repository"}-report.${extension}`;
    link.click();
    notify.success(`Export generated as ${format.toUpperCase()}`);
  };

  const handleShare = async () => {
    await navigator.clipboard.writeText(window.location.href);
    notify.success("Link copied to clipboard");
  };

  return (
    <header className="sticky top-14 z-20 border-b border-border bg-bg">
      <div className="flex flex-col gap-2 px-6 py-3 lg:px-8">
        {isLoading || !repository ? (
          <SkeletonText lines={2} className="max-w-md" />
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 flex-col gap-1.5">
              <Breadcrumb
                items={[
                  { label: "Dashboard", href: ROUTES.DASHBOARD },
                  { label: repository.fullName },
                ]}
              />
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="truncate text-base font-semibold text-text-primary">
                  {repository.fullName}
                </h1>
                <Badge variant="outline">{repository.visibility}</Badge>
                <span className="flex items-center gap-1 text-xs text-text-secondary">
                  <Star className="h-3.5 w-3.5" />
                  {formatNumberCompact(repository.stars)}
                </span>
                <span className="flex items-center gap-1 text-xs text-text-secondary">
                  <GitFork className="h-3.5 w-3.5" />
                  {formatNumberCompact(repository.forks)}
                </span>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                aria-label={
                  repository.isFavorite ? "Remove from favorites" : "Add to favorites"
                }
                onClick={() => toggleFavorite.mutate(repositoryId)}
              >
                <Star
                  className={cn(
                    "h-4 w-4",
                    repository.isFavorite && "fill-warning text-warning",
                  )}
                />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label={repository.isPinned ? "Unpin repository" : "Pin repository"}
                onClick={() => togglePin.mutate(repositoryId)}
              >
                <Pin
                  className={cn(
                    "h-4 w-4",
                    repository.isPinned && "fill-accent text-accent",
                  )}
                />
              </Button>
              <Dropdown>
                <DropdownTrigger className="h-9 gap-1.5 rounded-md border border-border bg-transparent px-3 text-sm font-medium text-text-primary transition-colors hover:bg-bg-card">
                  <Download className="h-3.5 w-3.5" />
                  Export
                </DropdownTrigger>
                <DropdownMenu align="end">
                  {EXPORT_FORMATS.map(({ format, label, extension }) => (
                    <DropdownItem
                      key={format}
                      onClick={() => handleExport(format, extension)}
                    >
                      {label}
                    </DropdownItem>
                  ))}
                </DropdownMenu>
              </Dropdown>
              <Button
                variant="outline"
                size="sm"
                leftIcon={<Share2 className="h-3.5 w-3.5" />}
                onClick={handleShare}
              >
                Share
              </Button>
            </div>
          </div>
        )}

        <nav className="flex items-center gap-1 overflow-x-auto">
          {TABS.map((tab) => (
            <NavLink
              key={tab.label}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                cn(
                  "whitespace-nowrap border-b-2 px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "border-accent text-text-primary"
                    : "border-transparent text-text-secondary hover:text-text-primary",
                )
              }
            >
              {tab.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
