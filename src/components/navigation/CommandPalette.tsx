import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  BarChart3,
  Bell,
  CreditCard,
  FolderGit2,
  LayoutDashboard,
  MessageSquare,
  Search,
  Settings,
  Star,
} from "lucide-react";
import { useCommandPalette } from "@/contexts/CommandPaletteContext";
import { useRepositories } from "@/hooks/queries";
import { ROUTES, buildRoute } from "@/constants";
import { cn } from "@/lib/cn";

interface CommandItem {
  id: string;
  label: string;
  group: "Navigate" | "Repositories";
  icon: typeof Search;
  onSelect: () => void;
}

export function CommandPalette() {
  const { isOpen, close } = useCommandPalette();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const { data: repositories = [] } = useRepositories();

  const staticCommands: CommandItem[] = useMemo(
    () => [
      {
        id: "dashboard",
        label: "Go to Dashboard",
        group: "Navigate",
        icon: LayoutDashboard,
        onSelect: () => navigate(ROUTES.DASHBOARD),
      },
      {
        id: "search",
        label: "Search repositories",
        group: "Navigate",
        icon: Search,
        onSelect: () => navigate(ROUTES.SEARCH),
      },
      {
        id: "favorites",
        label: "Favorites",
        group: "Navigate",
        icon: Star,
        onSelect: () => navigate(ROUTES.FAVORITES),
      },
      {
        id: "chat-history",
        label: "Chat history",
        group: "Navigate",
        icon: MessageSquare,
        onSelect: () => navigate(ROUTES.CHAT_HISTORY),
      },
      {
        id: "analytics",
        label: "Analytics",
        group: "Navigate",
        icon: BarChart3,
        onSelect: () => navigate(ROUTES.ANALYTICS),
      },
      {
        id: "notifications",
        label: "Notifications",
        group: "Navigate",
        icon: Bell,
        onSelect: () => navigate(ROUTES.NOTIFICATIONS),
      },
      {
        id: "settings",
        label: "Settings",
        group: "Navigate",
        icon: Settings,
        onSelect: () => navigate(ROUTES.SETTINGS),
      },
      {
        id: "subscription",
        label: "Subscription",
        group: "Navigate",
        icon: CreditCard,
        onSelect: () => navigate(ROUTES.SUBSCRIPTION),
      },
    ],
    [navigate],
  );

  const repoCommands: CommandItem[] = useMemo(
    () =>
      repositories.map((repo) => ({
        id: repo.id,
        label: repo.fullName,
        group: "Repositories" as const,
        icon: FolderGit2,
        onSelect: () => navigate(buildRoute(ROUTES.WORKSPACE, { repoId: repo.id })),
      })),
    [repositories, navigate],
  );

  const allCommands = [...staticCommands, ...repoCommands];
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = normalizedQuery
    ? allCommands.filter((command) =>
        command.label.toLowerCase().includes(normalizedQuery),
      )
    : allCommands;

  function handleSelect(command: CommandItem) {
    command.onSelect();
    setQuery("");
    close();
  }

  if (!isOpen) return null;

  return createPortal(
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-start justify-center pt-[15vh]">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/70"
          onClick={close}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: -8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: -8 }}
          transition={{ duration: 0.15 }}
          className="relative z-10 w-full max-w-lg overflow-hidden rounded-xl border border-border bg-bg-card shadow-elevated"
        >
          <div className="flex items-center gap-2 border-b border-border px-4 py-3">
            <Search className="h-4 w-4 text-text-tertiary" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search repositories, pages, actions…"
              className="w-full bg-transparent text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none"
            />
            <kbd className="rounded border border-border px-1.5 py-0.5 text-xxs text-text-tertiary">
              Esc
            </kbd>
          </div>
          <div className="max-h-96 overflow-y-auto p-2">
            {filtered.length === 0 ? (
              <p className="px-3 py-8 text-center text-sm text-text-secondary">
                No results found.
              </p>
            ) : (
              (["Navigate", "Repositories"] as const).map((group) => {
                const items = filtered.filter((c) => c.group === group);
                if (items.length === 0) return null;
                return (
                  <div key={group} className="mb-2">
                    <p className="px-2 py-1 text-xxs font-medium uppercase tracking-wide text-text-tertiary">
                      {group}
                    </p>
                    {items.map((command) => (
                      <button
                        key={command.id}
                        onClick={() => handleSelect(command)}
                        className={cn(
                          "flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-sm text-text-primary transition-colors",
                          "hover:bg-bg-overlay",
                        )}
                      >
                        <command.icon className="h-4 w-4 text-text-tertiary" />
                        {command.label}
                      </button>
                    ))}
                  </div>
                );
              })
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body,
  );
}
