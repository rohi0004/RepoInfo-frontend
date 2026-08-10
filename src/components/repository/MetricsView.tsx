import { useRepositoryMetrics } from "@/hooks/queries";
import { ProgressBar, SkeletonText, StatsCard } from "@/components/ui";
import { formatNumberCompact, formatPercent } from "@/lib/format";

interface MetricsViewProps {
  repositoryId: string;
}

export function MetricsView({ repositoryId }: MetricsViewProps) {
  const { data: metrics, isLoading } = useRepositoryMetrics(repositoryId);

  if (isLoading || !metrics) {
    return <SkeletonText lines={6} className="p-6" />;
  }

  return (
    <div className="grid grid-cols-2 gap-4 p-6 lg:grid-cols-4">
      <StatsCard label="Maintainability Index" value={metrics.maintainabilityIndex} />
      <StatsCard label="Cyclomatic Complexity" value={metrics.cyclomaticComplexity} />
      <div className="rounded-xl border border-border bg-bg-surface p-4">
        <p className="text-xs font-medium text-text-secondary">Test Coverage</p>
        {metrics.testCoverage === null ? (
          <p className="mt-2 text-sm text-text-tertiary">Not measured</p>
        ) : (
          <div className="mt-3">
            <ProgressBar value={metrics.testCoverage} showLabel />
          </div>
        )}
      </div>
      <StatsCard label="Technical Debt" value={`${metrics.technicalDebtHours}h`} />
      <StatsCard
        label="Duplicated Lines"
        value={formatPercent(metrics.duplicatedLinesPercent)}
      />
      <StatsCard label="Code Smells" value={metrics.codeSmells} />
      <StatsCard label="Bugs" value={metrics.bugs} />
      <StatsCard label="Lines of Code" value={formatNumberCompact(metrics.linesOfCode)} />
    </div>
  );
}
