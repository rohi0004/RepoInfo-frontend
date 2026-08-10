import { Menu, Search } from "lucide-react";
import { Logo } from "./Logo";
import { NotificationBell, UserMenu } from "@/components/navigation";
import { useCommandPalette } from "@/contexts/CommandPaletteContext";
import { useAppDispatch } from "@/store/hooks";
import { sidebarToggled } from "@/store/slices/uiSlice";

export function Navbar() {
  const { open } = useCommandPalette();
  const dispatch = useAppDispatch();

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b border-border bg-bg/95 px-4 backdrop-blur">
      <button
        type="button"
        onClick={() => dispatch(sidebarToggled())}
        className="flex h-8 w-8 items-center justify-center rounded-md text-text-secondary transition-colors hover:bg-bg-card hover:text-text-primary lg:hidden"
        aria-label="Toggle sidebar"
      >
        <Menu className="h-4 w-4" />
      </button>
      <Logo />
      <button
        type="button"
        onClick={open}
        className="ml-4 flex h-8 max-w-md flex-1 items-center gap-2 rounded-md border border-border bg-bg-surface px-3 text-sm text-text-tertiary transition-colors hover:border-text-tertiary"
      >
        <Search className="h-3.5 w-3.5" />
        <span className="flex-1 text-left">Search everywhere…</span>
        <kbd className="rounded border border-border px-1.5 py-0.5 text-xxs">⌘K</kbd>
      </button>
      <div className="ml-auto flex items-center gap-2">
        <NotificationBell />
        <UserMenu />
      </div>
    </header>
  );
}
