import type { SecurityFinding, SecuritySeverity } from "@/types";
import { useSecurityReport } from "@/hooks/queries";
import {
  SkeletonText,
  StatsCard,
  StatusBadge,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from "@/components/ui";
import { SEVERITY_ORDER } from "@/constants";
import { truncate } from "@/lib/format";

interface SecurityReportViewProps {
  repositoryId: string;
}

function sortBySeverity(findings: SecurityFinding[]): SecurityFinding[] {
  return [...findings].sort(
    (a, b) => SEVERITY_ORDER.indexOf(a.severity) - SEVERITY_ORDER.indexOf(b.severity),
  );
}

export function SecurityReportView({ repositoryId }: SecurityReportViewProps) {
  const { data: report, isLoading } = useSecurityReport(repositoryId);

  if (isLoading || !report) {
    return <SkeletonText lines={6} className="p-6" />;
  }

  const sortedFindings = sortBySeverity(report.findings);

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-wrap items-center gap-4">
        <StatsCard
          label="Security score"
          value={report.score}
          className="min-w-[160px]"
        />
        <div className="flex flex-wrap items-center gap-3">
          {SEVERITY_ORDER.map((severity: SecuritySeverity) => (
            <div key={severity} className="flex items-center gap-1.5">
              <StatusBadge status={severity} />
              <span className="text-sm text-text-secondary">
                {report.summary[severity]}
              </span>
            </div>
          ))}
        </div>
      </div>

      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>Title</TableHeaderCell>
            <TableHeaderCell>Severity</TableHeaderCell>
            <TableHeaderCell>Location</TableHeaderCell>
            <TableHeaderCell>Recommendation</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {sortedFindings.map((finding) => (
            <TableRow key={finding.id}>
              <TableCell>{finding.title}</TableCell>
              <TableCell>
                <StatusBadge status={finding.severity} />
              </TableCell>
              <TableCell className="font-mono text-xs">
                {finding.filePath}:{finding.line}
              </TableCell>
              <TableCell>{truncate(finding.recommendation, 80)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
