import { Clock } from "lucide-react";
import { useRepositories } from "@/hooks/queries";
import { useAppSelector } from "@/store/hooks";
import { RepositoryCard } from "@/components/repository";
import { SkeletonCard } from "@/components/ui";
import { EmptyState } from "@/components/common";
import type { Repository } from "@/types";

const DEFAULT_LIMIT = 6;

interface RecentRepositoriesSectionProps {
  limit?: number;
}

export function RecentRepositoriesSection({
  limit = DEFAULT_LIMIT,
}: RecentRepositoriesSectionProps) {
  const { data: repositories, isLoading } = useRepositories();
  const recentIds = useAppSelector((state) => state.repository.recentIds);
  const items = useAppSelector((state) => state.repository.items);

  const recentRepositories: Repository[] =
    recentIds.length > 0
      ? recentIds
          .map((id) => items[id])
          .filter((repo): repo is Repository => Boolean(repo))
          .slice(0, limit)
      : [...(repositories ?? [])]
          .sort(
            (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
          )
          .slice(0, limit);

  return (
    <section>
      <h2 className="mb-3 text-sm font-semibold text-text-primary">Recently viewed</h2>
      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: limit }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      ) : recentRepositories.length === 0 ? (
        <EmptyState
          icon={<Clock className="h-6 w-6" />}
          title="No recent repositories"
          description="Repositories you view will show up here."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recentRepositories.map((repository) => (
            <RepositoryCard key={repository.id} repository={repository} />
          ))}
        </div>
      )}
    </section>
  );
}
