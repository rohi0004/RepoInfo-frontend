import { AlertTriangle, CheckCircle2, CircleDot, Info, XCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import type { SecuritySeverity } from "@/types";

type Status = SecuritySeverity | "completed" | "in_progress" | "pending" | "failed";

const config: Record<Status, { label: string; className: string; icon: typeof Info }> = {
  critical: {
    label: "Critical",
    className: "bg-danger-muted text-danger",
    icon: XCircle,
  },
  high: { label: "High", className: "bg-danger-muted text-danger", icon: AlertTriangle },
  medium: {
    label: "Medium",
    className: "bg-warning-muted text-warning",
    icon: AlertTriangle,
  },
  low: { label: "Low", className: "bg-accent-muted text-accent", icon: Info },
  info: { label: "Info", className: "bg-bg-card text-text-secondary", icon: Info },
  completed: {
    label: "Completed",
    className: "bg-success-muted text-success",
    icon: CheckCircle2,
  },
  in_progress: {
    label: "In progress",
    className: "bg-accent-muted text-accent",
    icon: CircleDot,
  },
  pending: {
    label: "Pending",
    className: "bg-bg-card text-text-tertiary",
    icon: CircleDot,
  },
  failed: { label: "Failed", className: "bg-danger-muted text-danger", icon: XCircle },
};

export function StatusBadge({
  status,
  className,
}: {
  status: Status;
  className?: string;
}) {
  const { label, className: statusClassName, icon: Icon } = config[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xxs font-medium",
        statusClassName,
        className,
      )}
    >
      <Icon className="h-3 w-3" />
      {label}
    </span>
  );
}
