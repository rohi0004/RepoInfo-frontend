import type { MouseEvent } from "react";
import { Link } from "react-router-dom";
import { Eye, FolderGit2, GitFork, Pin, Star } from "lucide-react";
import type { Repository } from "@/types";
import { Card, CardContent, Badge, StatusBadge } from "@/components/ui";
import { formatNumberCompact } from "@/lib/format";
import { LANGUAGE_COLORS, ROUTES, buildRoute } from "@/constants";
import { cn } from "@/lib/cn";

const MAX_VISIBLE_TOPICS = 4;

interface RepositoryCardProps {
  repository: Repository;
  onToggleFavorite?: (id: string) => void;
  onTogglePin?: (id: string) => void;
}

export function RepositoryCard({
  repository,
  onToggleFavorite,
  onTogglePin,
}: RepositoryCardProps) {
  const destination =
    repository.processingStage === "completed"
      ? buildRoute(ROUTES.WORKSPACE, { repoId: repository.id })
      : buildRoute(ROUTES.PROCESSING, { repoId: repository.id });

  const statusValue =
    repository.processingStage === "completed"
      ? "completed"
      : repository.processingStage === "failed"
        ? "failed"
        : "in_progress";

  const visibleTopics = repository.topics.slice(0, MAX_VISIBLE_TOPICS);
  const hiddenTopicsCount = repository.topics.length - visibleTopics.length;

  const handleFavoriteClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    onToggleFavorite?.(repository.id);
  };

  const handlePinClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    onTogglePin?.(repository.id);
  };

  return (
    <Link to={destination} className="block h-full">
      <Card className="relative h-full transition-colors hover:border-accent">
        <div className="absolute right-3 top-3 flex items-center gap-1">
          <button
            type="button"
            aria-label={
              repository.isFavorite ? "Remove from favorites" : "Add to favorites"
            }
            onClick={handleFavoriteClick}
            className="rounded-md p-1.5 text-text-tertiary transition-colors hover:bg-bg-card hover:text-warning"
          >
            <Star
              className={cn(
                "h-4 w-4",
                repository.isFavorite && "fill-warning text-warning",
              )}
            />
          </button>
          <button
            type="button"
            aria-label={repository.isPinned ? "Unpin repository" : "Pin repository"}
            onClick={handlePinClick}
            className="rounded-md p-1.5 text-text-tertiary transition-colors hover:bg-bg-card hover:text-accent"
          >
            <Pin
              className={cn("h-4 w-4", repository.isPinned && "fill-accent text-accent")}
            />
          </button>
        </div>
        <CardContent className="flex h-full flex-col">
          <div className="flex items-start gap-2 pr-16">
            <FolderGit2 className="mt-0.5 h-5 w-5 shrink-0 text-text-secondary" />
            <p className="truncate text-sm font-semibold text-text-primary">
              {repository.fullName}
            </p>
          </div>

          <p className="mt-2 line-clamp-2 min-h-[2.5rem] text-xs text-text-secondary">
            {repository.description ?? "No description provided."}
          </p>

          {repository.primaryLanguage && (
            <div className="mt-3 flex items-center gap-1.5 text-xs text-text-secondary">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{
                  backgroundColor:
                    LANGUAGE_COLORS[repository.primaryLanguage] ?? "#8B949E",
                }}
              />
              {repository.primaryLanguage}
            </div>
          )}

          <div className="mt-3 flex items-center gap-4 text-xs text-text-secondary">
            <span className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5" />
              {formatNumberCompact(repository.stars)}
            </span>
            <span className="flex items-center gap-1">
              <GitFork className="h-3.5 w-3.5" />
              {formatNumberCompact(repository.forks)}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="h-3.5 w-3.5" />
              {formatNumberCompact(repository.watchers)}
            </span>
          </div>

          {visibleTopics.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {visibleTopics.map((topic) => (
                <Badge key={topic} variant="outline">
                  {topic}
                </Badge>
              ))}
              {hiddenTopicsCount > 0 && (
                <Badge variant="default">+{hiddenTopicsCount} more</Badge>
              )}
            </div>
          )}

          <div className="mt-auto flex items-center justify-between pt-4">
            <StatusBadge status={statusValue} />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
