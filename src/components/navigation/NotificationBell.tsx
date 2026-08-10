import { Bell } from "lucide-react";
import { Link } from "react-router-dom";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/Popover";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/common/EmptyState";
import { useNotifications } from "@/hooks/queries";
import { formatRelativeTime } from "@/lib/format";
import { ROUTES } from "@/constants";
import { cn } from "@/lib/cn";

export function NotificationBell() {
  const { data: notifications = [] } = useNotifications();
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <Popover>
      <PopoverTrigger>
        <span className="relative flex h-8 w-8 items-center justify-center rounded-md text-text-secondary transition-colors hover:bg-bg-card hover:text-text-primary">
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <span className="absolute right-1 top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-danger text-[9px] font-semibold text-white">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </span>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <h3 className="text-sm font-semibold text-text-primary">Notifications</h3>
          <Link to={ROUTES.NOTIFICATIONS} className="text-xs text-accent hover:underline">
            View all
          </Link>
        </div>
        <div className="max-h-80 overflow-y-auto">
          {notifications.length === 0 ? (
            <EmptyState
              title="No notifications"
              description="You're all caught up."
              className="py-10"
            />
          ) : (
            notifications.slice(0, 6).map((notification) => (
              <div
                key={notification.id}
                className={cn(
                  "border-b border-border px-4 py-3 last:border-0",
                  !notification.read && "bg-accent-muted/30",
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-medium text-text-primary">
                    {notification.title}
                  </p>
                  {!notification.read && <Badge variant="accent">New</Badge>}
                </div>
                <p className="mt-0.5 text-xs text-text-secondary">
                  {notification.message}
                </p>
                <p className="mt-1 text-xxs text-text-tertiary">
                  {formatRelativeTime(notification.createdAt)}
                </p>
              </div>
            ))
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
