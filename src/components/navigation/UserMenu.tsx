import { Link } from "react-router-dom";
import { CreditCard, LogOut, Settings, User } from "lucide-react";
import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownSeparator,
  DropdownTrigger,
} from "@/components/ui/Dropdown";
import { Avatar } from "@/components/ui/Avatar";
import { useAuth } from "@/hooks/useAuth";
import { ROUTES } from "@/constants";

export function UserMenu() {
  const { user, logout } = useAuth();
  if (!user) return null;

  return (
    <Dropdown>
      <DropdownTrigger>
        <Avatar name={user.displayName} src={user.avatarUrl} size="sm" />
      </DropdownTrigger>
      <DropdownMenu align="end" className="w-56">
        <div className="px-2.5 py-2">
          <p className="truncate text-sm font-medium text-text-primary">
            {user.displayName}
          </p>
          <p className="truncate text-xs text-text-secondary">{user.email}</p>
        </div>
        <DropdownSeparator />
        <DropdownItem>
          <Link to={ROUTES.PROFILE} className="flex w-full items-center gap-2">
            <User className="h-4 w-4" /> Profile
          </Link>
        </DropdownItem>
        <DropdownItem>
          <Link to={ROUTES.SETTINGS} className="flex w-full items-center gap-2">
            <Settings className="h-4 w-4" /> Settings
          </Link>
        </DropdownItem>
        <DropdownItem>
          <Link to={ROUTES.SUBSCRIPTION} className="flex w-full items-center gap-2">
            <CreditCard className="h-4 w-4" /> Subscription
          </Link>
        </DropdownItem>
        <DropdownSeparator />
        <DropdownItem destructive onClick={() => logout()}>
          <span className="flex w-full items-center gap-2">
            <LogOut className="h-4 w-4" /> Log out
          </span>
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
}
