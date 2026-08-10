import { useParams } from "react-router-dom";
import { MetricsView } from "@/components/repository";

export default function MetricsPage() {
  const { repoId } = useParams<{ repoId: string }>();
  if (!repoId) return null;

  return (
    <div className="p-6">
      <h2 className="mb-4 text-lg font-semibold text-text-primary">Metrics</h2>
      <MetricsView repositoryId={repoId} />
    </div>
  );
}
