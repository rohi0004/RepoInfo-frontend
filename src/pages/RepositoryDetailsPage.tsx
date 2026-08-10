import { Link, useParams } from "react-router-dom";
import {
  BookText,
  ExternalLink,
  GitCommitHorizontal,
  ScrollText,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StatsCard } from "@/components/ui/StatsCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { PageLoader } from "@/components/loading/PageLoader";
import { RepositoryLanguageBar } from "@/components/repository";
import {
  useArchitectureOverview,
  useRepository,
  useSecurityReport,
  useToggleFavorite,
  useTogglePin,
} from "@/hooks/queries";
import { formatNumberCompact } from "@/lib/format";
import { buildRoute, ROUTES } from "@/constants";

export default function RepositoryDetailsPage() {
  const { repoId } = useParams<{ repoId: string }>();
  const { data: repository, isLoading } = useRepository(repoId);
  const { data: architecture } = useArchitectureOverview(repoId);
  const { data: security } = useSecurityReport(repoId);
  const toggleFavorite = useToggleFavorite();
  const togglePin = useTogglePin();

  if (isLoading || !repository) return <PageLoader />;

  return (
    <div className="space-y-6">
      <PageHeader
        title={repository.fullName}
        description={repository.description ?? "No description provided."}
        actions={
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={() => toggleFavorite.mutate(repository.id)}
            >
              {repository.isFavorite ? "Unfavorite" : "Favorite"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => togglePin.mutate(repository.id)}
            >
              {repository.isPinned ? "Unpin" : "Pin"}
            </Button>
            <Link to={buildRoute(ROUTES.WORKSPACE, { repoId: repository.id })}>
              <Button size="sm" rightIcon={<ExternalLink className="h-4 w-4" />}>
                Open workspace
              </Button>
            </Link>
          </>
        }
      />

      <div className="flex items-center gap-2">
        <Badge variant="outline">{repository.visibility}</Badge>
        <StatusBadge
          status={
            repository.processingStage === "completed" ? "completed" : "in_progress"
          }
        />
        {repository.topics.map((topic) => (
          <Badge key={topic} variant="default">
            {topic}
          </Badge>
        ))}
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

      {architecture && (
        <div>
          <h3 className="mb-2 text-sm font-semibold text-text-primary">
            Architecture summary
          </h3>
          <p className="text-sm text-text-secondary">{architecture.summary}</p>
        </div>
      )}

      {security && (
        <div>
          <h3 className="mb-2 text-sm font-semibold text-text-primary">
            Security summary
          </h3>
          <p className="text-sm text-text-secondary">
            Security score {security.score}/100 — {security.summary.critical} critical,{" "}
            {security.summary.high} high severity findings.
          </p>
        </div>
      )}
    </div>
  );
}
