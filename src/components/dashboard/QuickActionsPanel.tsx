import { Link } from "react-router-dom";
import { BarChart3, ChevronRight, MessageSquare, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";
import { ROUTES } from "@/constants";

const ACTIONS = [
  { to: ROUTES.SEARCH, label: "Analyze a new repository", icon: Plus },
  { to: ROUTES.CHAT_HISTORY, label: "Start a conversation", icon: MessageSquare },
  { to: ROUTES.ANALYTICS, label: "View analytics", icon: BarChart3 },
];

export function QuickActionsPanel() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-1 p-2">
        {ACTIONS.map(({ to, label, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className="flex items-center gap-3 rounded-md px-2.5 py-2 text-sm text-text-primary transition-colors hover:bg-bg-card"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent-muted text-accent">
              <Icon className="h-4 w-4" />
            </span>
            <span className="flex-1">{label}</span>
            <ChevronRight className="h-4 w-4 text-text-tertiary" />
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
