import type { DependencyNode } from "@/types";
import { useDependencyGraph } from "@/hooks/queries";
import { Badge, SkeletonText } from "@/components/ui";

interface DependencyGraphViewProps {
  repositoryId: string;
}

const GROUPS: { type: DependencyNode["type"]; label: string }[] = [
  { type: "internal", label: "Internal" },
  { type: "external", label: "External" },
  { type: "dev", label: "Dev" },
];

export function DependencyGraphView({ repositoryId }: DependencyGraphViewProps) {
  const { data: graph, isLoading } = useDependencyGraph(repositoryId);

  if (isLoading || !graph) {
    return <SkeletonText lines={6} className="p-6" />;
  }

  const nodesByLabel = new Map(graph.nodes.map((node) => [node.id, node.label]));

  return (
    <div className="space-y-6 p-6">
      {GROUPS.map((group) => {
        const nodes = graph.nodes.filter((node) => node.type === group.type);
        if (nodes.length === 0) return null;
        return (
          <div key={group.type}>
            <h3 className="mb-2 text-xs font-medium uppercase tracking-wide text-text-tertiary">
              {group.label} ({nodes.length})
            </h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {nodes.map((node) => (
                <div
                  key={node.id}
                  className="flex items-center justify-between gap-2 rounded-md border border-border bg-bg-surface px-3 py-2"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-text-primary">
                      {node.label}
                    </p>
                    {node.version && (
                      <p className="text-xs text-text-tertiary">v{node.version}</p>
                    )}
                  </div>
                  {node.vulnerable && <Badge variant="danger">Vulnerable</Badge>}
                </div>
              ))}
            </div>
          </div>
        );
      })}

      <div>
        <h3 className="mb-2 text-xs font-medium uppercase tracking-wide text-text-tertiary">
          Relationships ({graph.edges.length})
        </h3>
        <div className="max-h-72 overflow-y-auto rounded-md border border-border bg-bg-surface">
          {graph.edges.map((edge, index) => (
            <div
              key={`${edge.source}-${edge.target}-${index}`}
              className="flex items-center gap-2 border-b border-border px-3 py-2 text-sm text-text-secondary last:border-b-0"
            >
              <span className="text-text-primary">
                {nodesByLabel.get(edge.source) ?? edge.source}
              </span>
              <span className="text-text-tertiary">→</span>
              <span className="text-text-primary">
                {nodesByLabel.get(edge.target) ?? edge.target}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
