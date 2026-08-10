import { useAuth } from "@/hooks/useAuth";
import { PageHeader } from "@/components/common/PageHeader";
import {
  DashboardStatsRow,
  PinnedRepositoriesSection,
  QuickActionsPanel,
  RecentRepositoriesSection,
} from "@/components/dashboard";

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Welcome back${user ? `, ${user.displayName.split(" ")[0]}` : ""}`}
        description="Here's what's happening across your repositories."
      />
      <DashboardStatsRow />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_280px]">
        <div className="space-y-8">
          <PinnedRepositoriesSection />
          <RecentRepositoriesSection />
        </div>
        <QuickActionsPanel />
      </div>
    </div>
  );
}
