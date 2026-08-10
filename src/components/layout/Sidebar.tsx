import { NavLink } from "react-router-dom";
import {
  BarChart3,
  Bookmark,
  CreditCard,
  LayoutDashboard,
  MessageSquare,
  Search,
  Settings,
  Star,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/constants";
import { useAppSelector } from "@/store/hooks";

const NAV_ITEMS = [
  { label: "Dashboard", href: ROUTES.DASHBOARD, icon: LayoutDashboard },
  { label: "Search", href: ROUTES.SEARCH, icon: Search },
  { label: "Saved", href: ROUTES.SAVED, icon: Bookmark },
  { label: "Favorites", href: ROUTES.FAVORITES, icon: Star },
  { label: "Chat history", href: ROUTES.CHAT_HISTORY, icon: MessageSquare },
  { label: "Analytics", href: ROUTES.ANALYTICS, icon: BarChart3 },
];

const BOTTOM_ITEMS = [
  { label: "Subscription", href: ROUTES.SUBSCRIPTION, icon: CreditCard },
  { label: "Settings", href: ROUTES.SETTINGS, icon: Settings },
];

export function Sidebar() {
  const collapsed = useAppSelector((state) => state.ui.sidebarCollapsed);

  return (
    <aside
      className={cn(
        "sticky top-14 flex h-[calc(100vh-56px)] shrink-0 flex-col border-r border-border bg-bg-surface transition-all duration-200",
        collapsed ? "w-[68px]" : "w-56",
      )}
    >
      <nav className="flex-1 space-y-0.5 overflow-y-auto p-2">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-accent-muted text-accent"
                  : "text-text-secondary hover:bg-bg-card hover:text-text-primary",
              )
            }
          >
            <item.icon className="h-4 w-4 shrink-0" />
            {!collapsed && <span className="truncate">{item.label}</span>}
          </NavLink>
        ))}
      </nav>
      <div className="space-y-0.5 border-t border-border p-2">
        {BOTTOM_ITEMS.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-accent-muted text-accent"
                  : "text-text-secondary hover:bg-bg-card hover:text-text-primary",
              )
            }
          >
            <item.icon className="h-4 w-4 shrink-0" />
            {!collapsed && <span className="truncate">{item.label}</span>}
          </NavLink>
        ))}
      </div>
    </aside>
  );
}
