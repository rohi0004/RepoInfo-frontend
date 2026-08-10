import { useMemo } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatsCard } from "@/components/ui/StatsCard";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/Card";
import { Tooltip } from "@/components/ui/Tooltip";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from "@/components/ui/Table";
import { PageLoader } from "@/components/loading/PageLoader";
import { useRepositories, useConversations } from "@/hooks/queries";
import { useAppSelector } from "@/store/hooks";
import { formatNumberCompact } from "@/lib/format";
import { LANGUAGE_COLORS } from "@/constants";

const WEEKLY_ACTIVITY = [
  { day: "Mon", conversations: 8 },
  { day: "Tue", conversations: 14 },
  { day: "Wed", conversations: 11 },
  { day: "Thu", conversations: 19 },
  { day: "Fri", conversations: 23 },
  { day: "Sat", conversations: 7 },
  { day: "Sun", conversations: 5 },
];

export default function AnalyticsPage() {
  const { data: repositories, isLoading } = useRepositories();
  const { data: conversations } = useConversations();
  const favoriteCount = useAppSelector((state) => state.repository.favoriteIds.length);

  const languageTotals = useMemo(() => {
    const totals = new Map<string, number>();
    for (const repo of repositories ?? []) {
      for (const lang of repo.languages) {
        totals.set(lang.language, (totals.get(lang.language) ?? 0) + lang.bytes);
      }
    }
    const totalBytes = Array.from(totals.values()).reduce((sum, v) => sum + v, 0) || 1;
    return Array.from(totals.entries())
      .map(([language, bytes]) => ({ language, percentage: (bytes / totalBytes) * 100 }))
      .sort((a, b) => b.percentage - a.percentage)
      .slice(0, 6);
  }, [repositories]);

  const topRepositories = useMemo(
    () =>
      [...(repositories ?? [])].sort((a, b) => b.totalLines - a.totalLines).slice(0, 5),
    [repositories],
  );

  const maxActivity = Math.max(...WEEKLY_ACTIVITY.map((d) => d.conversations));

  if (isLoading) return <PageLoader />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        description="Usage trends across your repositories and conversations."
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatsCard label="Repositories analyzed" value={repositories?.length ?? 0} />
        <StatsCard label="Favorites" value={favoriteCount} />
        <StatsCard label="Conversations" value={conversations?.length ?? 0} />
        <StatsCard
          label="Total lines analyzed"
          value={formatNumberCompact(
            (repositories ?? []).reduce((sum, repo) => sum + repo.totalLines, 0),
          )}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Weekly conversation activity</CardTitle>
          <CardDescription>
            Number of AI conversations started per day, last 7 days.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-40 items-end gap-3">
            {WEEKLY_ACTIVITY.map((entry) => (
              <div key={entry.day} className="flex flex-1 flex-col items-center gap-2">
                <Tooltip content={`${entry.conversations} conversations`}>
                  <div
                    className="w-full rounded-t-md bg-accent transition-opacity hover:opacity-80"
                    style={{
                      height: `${(entry.conversations / maxActivity) * 100}%`,
                      minHeight: 4,
                    }}
                  />
                </Tooltip>
                <span className="text-xxs text-text-tertiary">{entry.day}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Top languages</CardTitle>
            <CardDescription>
              Aggregated across all analyzed repositories.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {languageTotals.map((lang) => (
              <div key={lang.language}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-text-secondary">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{
                        backgroundColor: LANGUAGE_COLORS[lang.language] ?? "#8B949E",
                      }}
                    />
                    {lang.language}
                  </span>
                  <span className="text-text-tertiary">
                    {lang.percentage.toFixed(1)}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-bg-card">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${lang.percentage}%`,
                      backgroundColor: LANGUAGE_COLORS[lang.language] ?? "#8B949E",
                    }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Largest repositories</CardTitle>
            <CardDescription>By total lines of code.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table className="border-0">
              <TableHead>
                <TableRow>
                  <TableHeaderCell>Repository</TableHeaderCell>
                  <TableHeaderCell>Lines</TableHeaderCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {topRepositories.map((repo) => (
                  <TableRow key={repo.id}>
                    <TableCell>{repo.fullName}</TableCell>
                    <TableCell>{formatNumberCompact(repo.totalLines)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
