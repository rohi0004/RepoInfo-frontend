import { useParams } from "react-router-dom";
import { BookText, GitCommitHorizontal, ScrollText, Users } from "lucide-react";
import { StatsCard } from "@/components/ui/StatsCard";
import { Badge } from "@/components/ui/Badge";
import { SkeletonText } from "@/components/ui/Skeleton";
import { RepositoryLanguageBar } from "@/components/repository";
import { useRepository } from "@/hooks/queries";
import { formatDate, formatNumberCompact } from "@/lib/format";

export default function OverviewPage() {
  const { repoId } = useParams<{ repoId: string }>();
  const { data: repository, isLoading } = useRepository(repoId);

  if (isLoading || !repository) {
    return (
      <div className="p-6">
        <SkeletonText lines={6} />
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <div>
        <h2 className="text-lg font-semibold text-text-primary">About this repository</h2>
        <p className="mt-2 text-sm text-text-secondary">
          {repository.description ?? "No description provided."}
        </p>
        {repository.topics.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {repository.topics.map((topic) => (
              <Badge key={topic} variant="outline">
                {topic}
              </Badge>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatsCard
          label="Files"
          value={formatNumberCompact(repository.fileCount)}
          icon={<ScrollText className="h-4 w-4" />}
        />
        <StatsCard
          label="Lines of code"
          value={formatNumberCompact(repository.totalLines)}
          icon={<BookText className="h-4 w-4" />}
        />
        <StatsCard
          label="Contributors"
          value={formatNumberCompact(repository.contributorsCount)}
          icon={<Users className="h-4 w-4" />}
        />
        <StatsCard
          label="Commits"
          value={formatNumberCompact(repository.commitCount)}
          icon={<GitCommitHorizontal className="h-4 w-4" />}
        />
      </div>

      {repository.languages.length > 0 && (
        <div>
          <h3 className="mb-3 text-sm font-semibold text-text-primary">Languages</h3>
          <RepositoryLanguageBar languages={repository.languages} />
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 text-sm md:grid-cols-3">
        <div>
          <p className="text-text-tertiary">Default branch</p>
          <p className="mt-0.5 font-mono text-text-primary">{repository.defaultBranch}</p>
        </div>
        <div>
          <p className="text-text-tertiary">License</p>
          <p className="mt-0.5 text-text-primary">{repository.license ?? "None"}</p>
        </div>
        <div>
          <p className="text-text-tertiary">Last analyzed</p>
          <p className="mt-0.5 text-text-primary">
            {repository.lastAnalyzedAt
              ? formatDate(repository.lastAnalyzedAt)
              : "Not yet analyzed"}
          </p>
        </div>
      </div>
    </div>
  );
}
