import { useParams } from "react-router-dom";
import { ArchitectureView } from "@/components/repository";

export default function ArchitecturePage() {
  const { repoId } = useParams<{ repoId: string }>();
  if (!repoId) return null;

  return (
    <div className="p-6">
      <h2 className="mb-4 text-lg font-semibold text-text-primary">Architecture</h2>
      <ArchitectureView repositoryId={repoId} />
    </div>
  );
}
