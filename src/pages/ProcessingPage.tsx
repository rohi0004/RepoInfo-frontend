import { useParams } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { CommandPalette } from "@/components/navigation/CommandPalette";
import { ProcessingStatusView } from "@/components/repository";

export default function ProcessingPage() {
  const { repoId } = useParams<{ repoId: string }>();
  if (!repoId) return null;

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <div className="mx-auto max-w-2xl px-6 py-16">
        <ProcessingStatusView repositoryId={repoId} />
      </div>
      <CommandPalette />
    </div>
  );
}
