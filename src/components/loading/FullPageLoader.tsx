import { Loader2 } from "lucide-react";

export function FullPageLoader() {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-bg">
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="h-6 w-6 animate-spin text-accent" />
        <p className="text-sm text-text-secondary">Loading RepoInfo…</p>
      </div>
    </div>
  );
}
