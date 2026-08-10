import { Link } from "react-router-dom";
import { AlertTriangle } from "lucide-react";
import { useProcessingStatus } from "@/hooks/queries";
import { Button, ProgressTimeline } from "@/components/ui";
import { EmptyState } from "@/components/common";
import { buildRoute, ROUTES } from "@/constants";

interface ProcessingStatusViewProps {
  repositoryId: string;
}

export function ProcessingStatusView({ repositoryId }: ProcessingStatusViewProps) {
  const { data: repository, refetch } = useProcessingStatus(repositoryId);

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <div className="mb-8 text-center">
        <h1 className="text-lg font-semibold text-text-primary">
          {repository?.fullName ?? "Analyzing repository…"}
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          We&apos;re cloning, indexing, and analyzing this repository.
        </p>
      </div>

      {repository && <ProgressTimeline steps={repository.processingSteps} />}

      {repository?.processingStage === "completed" && (
        <div className="mt-8 flex justify-center">
          <Link to={buildRoute(ROUTES.WORKSPACE, { repoId: repositoryId })}>
            <Button>Open workspace</Button>
          </Link>
        </div>
      )}

      {repository?.processingStage === "failed" && (
        <EmptyState
          icon={<AlertTriangle className="h-6 w-6" />}
          title="Analysis failed"
          description="Something went wrong while analyzing this repository."
          action={
            <Button onClick={() => refetch()} variant="outline">
              Retry
            </Button>
          }
        />
      )}
    </div>
  );
}
