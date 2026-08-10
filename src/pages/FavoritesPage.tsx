import { Star } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { SkeletonCard } from "@/components/ui/Skeleton";
import { RepositoryCard } from "@/components/repository";
import { useRepositories, useToggleFavorite, useTogglePin } from "@/hooks/queries";

export default function FavoritesPage() {
  const { data: repositories, isLoading } = useRepositories();
  const toggleFavorite = useToggleFavorite();
  const togglePin = useTogglePin();

  const favorites = (repositories ?? []).filter((repo) => repo.isFavorite);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Favorites"
        description="Repositories you've marked as favorites."
      />
      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : favorites.length === 0 ? (
        <EmptyState
          icon={<Star className="h-6 w-6" />}
          title="No favorites yet"
          description="Star a repository from its workspace to see it here."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {favorites.map((repo) => (
            <RepositoryCard
              key={repo.id}
              repository={repo}
              onToggleFavorite={(id) => toggleFavorite.mutate(id)}
              onTogglePin={(id) => togglePin.mutate(id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
