import { SearchX } from "lucide-react";
import type { Repository } from "@/types";
import { SkeletonCard } from "@/components/ui";
import { EmptyState } from "@/components/common";
import { RepositoryCard } from "./RepositoryCard";

const SKELETON_COUNT = 6;

interface RepositorySearchResultsProps {
  repositories: Repository[];
  isLoading: boolean;
}

export function RepositorySearchResults({
  repositories,
  isLoading,
}: RepositorySearchResultsProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: SKELETON_COUNT }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    );
  }

  if (repositories.length === 0) {
    return (
      <EmptyState
        icon={<SearchX className="h-6 w-6" />}
        title="No repositories found"
        description="Try a different search term or paste a full GitHub URL."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {repositories.map((repository) => (
        <RepositoryCard key={repository.id} repository={repository} />
      ))}
    </div>
  );
}
