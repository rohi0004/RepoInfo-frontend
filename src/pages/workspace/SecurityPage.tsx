import { useParams } from "react-router-dom";
import { SecurityReportView } from "@/components/repository";

export default function SecurityPage() {
  const { repoId } = useParams<{ repoId: string }>();
  if (!repoId) return null;

  return (
    <div className="p-6">
      <h2 className="mb-4 text-lg font-semibold text-text-primary">Security</h2>
      <SecurityReportView repositoryId={repoId} />
    </div>
  );
}
