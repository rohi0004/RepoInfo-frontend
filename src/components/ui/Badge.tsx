import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type BadgeVariant =
  "default" | "accent" | "success" | "danger" | "warning" | "outline";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  icon?: ReactNode;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-bg-card text-text-secondary border border-border",
  accent: "bg-accent-muted text-accent border border-transparent",
  success: "bg-success-muted text-success border border-transparent",
  danger: "bg-danger-muted text-danger border border-transparent",
  warning: "bg-warning-muted text-warning border border-transparent",
  outline: "bg-transparent text-text-secondary border border-border",
};

export function Badge({
  variant = "default",
  icon,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xxs font-medium",
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      {icon}
      {children}
    </span>
  );
}
