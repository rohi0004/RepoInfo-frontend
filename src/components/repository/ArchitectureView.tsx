import { useArchitectureOverview } from "@/hooks/queries";
import { Accordion, AccordionItem, Badge, SkeletonText } from "@/components/ui";

interface ArchitectureViewProps {
  repositoryId: string;
}

export function ArchitectureView({ repositoryId }: ArchitectureViewProps) {
  const { data: architecture, isLoading } = useArchitectureOverview(repositoryId);

  if (isLoading || !architecture) {
    return <SkeletonText lines={6} />;
  }

  return (
    <div className="space-y-6 p-6">
      <div>
        <h2 className="text-lg font-semibold text-text-primary">
          {architecture.pattern}
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-text-secondary">
          {architecture.summary}
        </p>
      </div>

      <div>
        <h3 className="text-xs font-medium uppercase tracking-wide text-text-tertiary">
          Entry points
        </h3>
        <ul className="mt-2 space-y-1">
          {architecture.entryPoints.map((entryPoint) => (
            <li key={entryPoint} className="font-mono text-xs text-text-secondary">
              {entryPoint}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="mb-1 text-xs font-medium uppercase tracking-wide text-text-tertiary">
          Layers
        </h3>
        <Accordion defaultOpen={architecture.layers.map((layer) => layer.id)}>
          {architecture.layers.map((layer) => (
            <AccordionItem key={layer.id} id={layer.id} title={layer.name}>
              <p>{layer.description}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {layer.components.map((component) => (
                  <Badge key={component} variant="outline">
                    {component}
                  </Badge>
                ))}
              </div>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
