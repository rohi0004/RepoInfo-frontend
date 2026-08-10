import { useParams } from "react-router-dom";
import { DependencyGraphView } from "@/components/repository";

export default function DependenciesPage() {
  const { repoId } = useParams<{ repoId: string }>();
  if (!repoId) return null;

  return (
    <div className="p-6">
      <h2 className="mb-4 text-lg font-semibold text-text-primary">Dependencies</h2>
      <DependencyGraphView repositoryId={repoId} />
    </div>
  );
}
