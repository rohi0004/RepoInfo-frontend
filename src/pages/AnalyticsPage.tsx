import { useMemo, useState } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { StatsCard } from "@/components/ui/StatsCard";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/Card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from "@/components/ui/Table";
import { PageLoader } from "@/components/loading/PageLoader";
import { useAnalytics, useRepositories, useConversations } from "@/hooks/queries";
import { useAppSelector } from "@/store/hooks";
import { formatCurrency, formatNumberCompact } from "@/lib/format";
import { LANGUAGE_COLORS } from "@/constants";

export default function AnalyticsPage() {
  const [days, setDays] = useState(30);
  const { data: repositories, isLoading } = useRepositories();
  const { data: conversations } = useConversations();
  const analyticsQuery = useAnalytics(days);
  const favoriteCount = useAppSelector((state) => state.repository.favoriteIds.length);
  const analytics = analyticsQuery.data;
  const series = analytics?.series ?? [];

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

  const periodRepositories = series.reduce(
    (sum, point) => sum + point.repositoriesAnalyzed,
    0,
  );
  const periodMessages = series.reduce((sum, point) => sum + point.chatMessagesSent, 0);
  const periodRequests = series.reduce((sum, point) => sum + point.apiRequests, 0);
  const maxActivity = Math.max(
    1,
    ...series.flatMap((point) => [point.repositoriesAnalyzed, point.chatMessagesSent]),
  );
  const dateFormatter = new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

  if (isLoading || analyticsQuery.isLoading) return <PageLoader />;
  if (analyticsQuery.isError || !analytics) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Analytics"
          description="Usage trends across your repositories and conversations."
        />
        <Card role="alert">
          <CardContent className="text-sm text-danger">
            Usage analytics could not be loaded. Refresh the page to try again.
          </CardContent>
        </Card>
      </div>
    );
  }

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
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <CardTitle>Usage activity</CardTitle>
            <CardDescription>
              Repository analyses and chat messages over the selected period.
            </CardDescription>
          </div>
          <label className="flex items-center gap-2 text-xs text-text-secondary">
            <span>Period</span>
            <select
              aria-label="Analytics period"
              className="rounded-md border border-border bg-bg-surface px-2 py-1.5 text-text-primary"
              value={days}
              onChange={(event) => setDays(Number(event.target.value))}
            >
              <option value={7}>Last 7 days</option>
              <option value={30}>Last 30 days</option>
              <option value={90}>Last 90 days</option>
            </select>
          </label>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            <StatsCard label="Repository analyses" value={periodRepositories} />
            <StatsCard label="Chat messages" value={periodMessages} />
            <StatsCard
              label="AI tokens"
              value={formatNumberCompact(analytics.totalTokens)}
            />
            <StatsCard label="API requests" value={formatNumberCompact(periodRequests)} />
            <StatsCard
              label="Estimated AI cost"
              value={formatCurrency(analytics.totalCostUsd)}
            />
          </div>
          <div className="flex items-center gap-4 text-xs text-text-secondary">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-accent" />
              Repository analyses
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-success" />
              Chat messages
            </span>
          </div>
          <div aria-hidden="true" className="flex h-40 items-end gap-px">
            {series.map((point) => (
              <div
                key={point.date}
                className="flex h-full flex-1 items-end justify-center gap-px"
                title={`${dateFormatter.format(new Date(`${point.date}T00:00:00Z`))}: ${point.repositoriesAnalyzed} repository analyses, ${point.chatMessagesSent} chat messages`}
              >
                <div
                  className="w-1/2 rounded-t-sm bg-accent transition-opacity hover:opacity-80"
                  style={{
                    height: `${(point.repositoriesAnalyzed / maxActivity) * 100}%`,
                    minHeight: point.repositoriesAnalyzed > 0 ? 2 : 0,
                  }}
                />
                <div
                  className="w-1/2 rounded-t-sm bg-success transition-opacity hover:opacity-80"
                  style={{
                    height: `${(point.chatMessagesSent / maxActivity) * 100}%`,
                    minHeight: point.chatMessagesSent > 0 ? 2 : 0,
                  }}
                />
              </div>
            ))}
          </div>
          <ul className="sr-only">
            {series.map((point) => (
              <li key={point.date}>
                {dateFormatter.format(new Date(`${point.date}T00:00:00Z`))}:{" "}
                {point.repositoriesAnalyzed} repository analyses, {point.chatMessagesSent}{" "}
                chat messages
              </li>
            ))}
          </ul>
          {series.length > 0 && (
            <div className="flex justify-between text-xxs text-text-tertiary">
              <span>{dateFormatter.format(new Date(`${series[0].date}T00:00:00Z`))}</span>
              <span>
                {dateFormatter.format(
                  new Date(`${series[series.length - 1].date}T00:00:00Z`),
                )}
              </span>
            </div>
          )}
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
