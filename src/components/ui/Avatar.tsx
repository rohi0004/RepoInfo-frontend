import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { initialsFromName } from "@/lib/format";

interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string | null;
  name: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  status?: "online" | "offline" | "busy";
}

const sizeClasses = {
  xs: "h-5 w-5 text-xxs",
  sm: "h-7 w-7 text-xs",
  md: "h-9 w-9 text-sm",
  lg: "h-12 w-12 text-base",
  xl: "h-16 w-16 text-lg",
};

const statusColors = {
  online: "bg-success",
  offline: "bg-text-tertiary",
  busy: "bg-danger",
};

export function Avatar({
  src,
  name,
  size = "md",
  status,
  className,
  ...props
}: AvatarProps) {
  return (
    <div className={cn("relative inline-flex shrink-0", className)} {...props}>
      {src ? (
        <img
          src={src}
          alt={name}
          className={cn("rounded-full object-cover", sizeClasses[size])}
        />
      ) : (
        <div
          className={cn(
            "flex items-center justify-center rounded-full bg-accent-muted font-semibold text-accent",
            sizeClasses[size],
          )}
        >
          {initialsFromName(name)}
        </div>
      )}
      {status && (
        <span
          className={cn(
            "absolute bottom-0 right-0 block rounded-full ring-2 ring-bg-card",
            status && statusColors[status],
            size === "xs" || size === "sm" ? "h-1.5 w-1.5" : "h-2.5 w-2.5",
          )}
        />
      )}
    </div>
  );
}
