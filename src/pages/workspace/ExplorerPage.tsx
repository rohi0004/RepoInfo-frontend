import { useParams } from "react-router-dom";
import { File } from "lucide-react";
import { SkeletonText } from "@/components/ui/Skeleton";
import { EmptyState } from "@/components/common/EmptyState";
import { FileTreeView } from "@/components/repository";
import { useRepositoryTree } from "@/hooks/queries";
import { useWorkspace } from "@/contexts/WorkspaceContext";
import { formatBytes } from "@/lib/format";
import type { FileTreeNode } from "@/types";

export default function ExplorerPage() {
  const { repoId } = useParams<{ repoId: string }>();
  const { data: nodes, isLoading } = useRepositoryTree(repoId);
  const { selectedFilePath, setSelectedFilePath } = useWorkspace();

  function findNodeByPath(
    list: FileTreeNode[] | undefined,
    path: string,
  ): FileTreeNode | undefined {
    for (const node of list ?? []) {
      if (node.path === path) return node;
      if (node.children) {
        const match = findNodeByPath(node.children, path);
        if (match) return match;
      }
    }
    return undefined;
  }

  const selectedNode = selectedFilePath
    ? findNodeByPath(nodes, selectedFilePath)
    : undefined;

  if (isLoading) {
    return (
      <div className="p-6">
        <SkeletonText lines={8} />
      </div>
    );
  }

  return (
    <div className="grid h-full grid-cols-1 gap-6 p-6 lg:grid-cols-[1fr_280px]">
      <div>
        <h2 className="mb-3 text-lg font-semibold text-text-primary">File explorer</h2>
        <FileTreeView
          nodes={nodes ?? []}
          selectedPath={selectedFilePath}
          onSelectFile={(node) => setSelectedFilePath(node.path)}
        />
      </div>
      <div className="rounded-xl border border-border bg-bg-surface p-4">
        <h3 className="text-sm font-semibold text-text-primary">File details</h3>
        {selectedNode ? (
          <div className="mt-3 space-y-2 text-sm">
            <p className="flex items-center gap-2 text-text-primary">
              <File className="h-4 w-4 text-text-tertiary" />
              {selectedNode.name}
            </p>
            <p className="font-mono text-xs text-text-secondary">{selectedNode.path}</p>
            {selectedNode.language && (
              <p className="text-text-secondary">Language: {selectedNode.language}</p>
            )}
            {typeof selectedNode.sizeBytes === "number" && (
              <p className="text-text-secondary">
                Size: {formatBytes(selectedNode.sizeBytes)}
              </p>
            )}
          </div>
        ) : (
          <EmptyState
            className="py-8"
            icon={<File className="h-5 w-5" />}
            title="No file selected"
            description="Select a file from the tree to preview its details."
          />
        )}
      </div>
    </div>
  );
}
