import { cn } from "@/lib/cn";

interface ProgressBarProps {
  value: number;
  max?: number;
  variant?: "accent" | "success" | "danger" | "warning";
  className?: string;
  showLabel?: boolean;
}

const variantClasses = {
  accent: "bg-accent",
  success: "bg-success",
  danger: "bg-danger",
  warning: "bg-warning",
};

export function ProgressBar({
  value,
  max = 100,
  variant = "accent",
  className,
  showLabel,
}: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={cn("w-full", className)}>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-bg-card">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500 ease-out",
            variantClasses[variant],
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <p className="mt-1 text-xs text-text-secondary">{Math.round(percentage)}%</p>
      )}
    </div>
  );
}
