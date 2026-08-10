import { Bell, FolderGit2, MessageSquare, Star } from "lucide-react";
import { useConversations, useNotifications, useRepositories } from "@/hooks/queries";
import { useAppSelector } from "@/store/hooks";
import { StatsCard } from "@/components/ui";

export function DashboardStatsRow() {
  const { data: repositories } = useRepositories();
  const { data: conversations } = useConversations();
  useNotifications();

  const favoriteCount = useAppSelector((state) => state.repository.favoriteIds.length);
  const unreadCount = useAppSelector((state) => state.notification.unreadCount);

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      <StatsCard
        label="Total repositories"
        value={repositories?.length ?? 0}
        icon={<FolderGit2 className="h-4 w-4" />}
      />
      <StatsCard
        label="Favorites"
        value={favoriteCount}
        icon={<Star className="h-4 w-4" />}
      />
      <StatsCard
        label="Conversations"
        value={conversations?.length ?? 0}
        icon={<MessageSquare className="h-4 w-4" />}
      />
      <StatsCard
        label="Unread notifications"
        value={unreadCount}
        icon={<Bell className="h-4 w-4" />}
      />
    </div>
  );
}
