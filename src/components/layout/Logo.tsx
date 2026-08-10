import { Link } from "react-router-dom";
import { ROUTES } from "@/constants";
import { cn } from "@/lib/cn";

export function Logo({
  className,
  iconOnly,
}: {
  className?: string;
  iconOnly?: boolean;
}) {
  return (
    <Link to={ROUTES.DASHBOARD} className={cn("flex items-center gap-2", className)}>
      <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" fill="none">
        <rect width="32" height="32" rx="7" fill="#0D1117" />
        <path
          d="M9 21.5V10.5C9 9.67157 9.67157 9 10.5 9H17.5L23 14.5V21.5C23 22.3284 22.3284 23 21.5 23H10.5C9.67157 23 9 22.3284 9 21.5Z"
          stroke="#2F81F7"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M17 9V13.5C17 14.0523 17.4477 14.5 18 14.5H23"
          stroke="#2F81F7"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="16" cy="18.5" r="2.1" stroke="#F0F6FC" strokeWidth="1.4" />
      </svg>
      {!iconOnly && (
        <span className="text-sm font-semibold text-text-primary">RepoInfo</span>
      )}
    </Link>
  );
}
