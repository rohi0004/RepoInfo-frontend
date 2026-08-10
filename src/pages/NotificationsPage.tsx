import { Link } from "react-router-dom";
import { Bell, CreditCard, MessageSquare, ShieldAlert, FolderGit2 } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { EmptyState } from "@/components/common/EmptyState";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { PageLoader } from "@/components/loading/PageLoader";
import {
  useMarkAllNotificationsRead,
  useMarkNotificationRead,
  useNotifications,
} from "@/hooks/queries";
import { formatRelativeTime } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { NotificationCategory } from "@/types";

const CATEGORY_ICON: Record<NotificationCategory, typeof Bell> = {
  repository: FolderGit2,
  chat: MessageSquare,
  billing: CreditCard,
  security: ShieldAlert,
  system: Bell,
};

export default function NotificationsPage() {
  const { data: notifications, isLoading } = useNotifications();
  const markAsRead = useMarkNotificationRead();
  const markAllAsRead = useMarkAllNotificationsRead();

  if (isLoading) return <PageLoader />;

  const hasUnread = notifications?.some((n) => !n.read);

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader
        title="Notifications"
        description="Stay up to date on your repositories, conversations, and billing."
        actions={
          hasUnread && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => markAllAsRead.mutate()}
              isLoading={markAllAsRead.isPending}
            >
              Mark all as read
            </Button>
          )
        }
      />

      {!notifications || notifications.length === 0 ? (
        <EmptyState
          icon={<Bell className="h-6 w-6" />}
          title="No notifications"
          description="You're all caught up."
        />
      ) : (
        <div className="mt-4 divide-y divide-border rounded-xl border border-border bg-bg-surface">
          {notifications.map((notification) => {
            const Icon = CATEGORY_ICON[notification.category];
            const content = (
              <div
                className={cn(
                  "flex items-start gap-3 px-4 py-4 transition-colors hover:bg-bg-card",
                  !notification.read && "bg-accent-muted/20",
                )}
                onClick={() => !notification.read && markAsRead.mutate(notification.id)}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-bg-card text-text-secondary">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-text-primary">
                      {notification.title}
                    </p>
                    {!notification.read && <Badge variant="accent">New</Badge>}
                  </div>
                  <p className="mt-0.5 text-sm text-text-secondary">
                    {notification.message}
                  </p>
                  <p className="mt-1 text-xxs text-text-tertiary">
                    {formatRelativeTime(notification.createdAt)}
                  </p>
                </div>
              </div>
            );
            return notification.actionUrl ? (
              <Link
                key={notification.id}
                to={notification.actionUrl}
                className="block cursor-pointer"
              >
                {content}
              </Link>
            ) : (
              <div key={notification.id} className="cursor-pointer">
                {content}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
