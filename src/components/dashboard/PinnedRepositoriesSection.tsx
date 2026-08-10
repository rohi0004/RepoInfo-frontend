import { Pin } from "lucide-react";
import { useRepositories } from "@/hooks/queries";
import { useAppSelector } from "@/store/hooks";
import { RepositoryCard } from "@/components/repository";
import { SkeletonCard } from "@/components/ui";
import { EmptyState } from "@/components/common";
import type { Repository } from "@/types";

export function PinnedRepositoriesSection() {
  const { isLoading } = useRepositories();
  const pinnedIds = useAppSelector((state) => state.repository.pinnedIds);
  const items = useAppSelector((state) => state.repository.items);

  const pinnedRepositories: Repository[] = pinnedIds
    .map((id) => items[id])
    .filter((repo): repo is Repository => Boolean(repo) && repo.isPinned);

  return (
    <section>
      <h2 className="mb-3 text-sm font-semibold text-text-primary">
        Pinned repositories
      </h2>
      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      ) : pinnedRepositories.length === 0 ? (
        <EmptyState
          icon={<Pin className="h-6 w-6" />}
          title="No pinned repositories"
          description="Pin repositories you work with often to find them quickly."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pinnedRepositories.map((repository) => (
            <RepositoryCard key={repository.id} repository={repository} />
          ))}
        </div>
      )}
    </section>
  );
}
