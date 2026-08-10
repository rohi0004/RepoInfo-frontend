import { Check, Loader2, X } from "lucide-react";
import { cn } from "@/lib/cn";
import type { ProcessingStep } from "@/types";

export function ProgressTimeline({
  steps,
  className,
}: {
  steps: ProcessingStep[];
  className?: string;
}) {
  return (
    <ol className={cn("relative space-y-0", className)}>
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        return (
          <li key={step.stage} className="relative flex gap-3 pb-6 last:pb-0">
            {!isLast && (
              <span
                className={cn(
                  "absolute left-[11px] top-6 h-full w-px",
                  step.status === "completed" ? "bg-success" : "bg-border",
                )}
              />
            )}
            <span
              className={cn(
                "z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2",
                step.status === "completed" && "border-success bg-success text-white",
                step.status === "in_progress" && "border-accent bg-bg-card text-accent",
                step.status === "pending" &&
                  "border-border bg-bg-card text-text-tertiary",
                step.status === "failed" && "border-danger bg-danger text-white",
              )}
            >
              {step.status === "completed" && <Check className="h-3.5 w-3.5" />}
              {step.status === "in_progress" && (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              )}
              {step.status === "failed" && <X className="h-3.5 w-3.5" />}
              {step.status === "pending" && (
                <span className="h-1.5 w-1.5 rounded-full bg-text-tertiary" />
              )}
            </span>
            <div className="flex-1 pt-0.5">
              <p
                className={cn(
                  "text-sm font-medium",
                  step.status === "pending" ? "text-text-tertiary" : "text-text-primary",
                )}
              >
                {step.label}
              </p>
              {step.detail && (
                <p className="mt-0.5 text-xs text-text-secondary">{step.detail}</p>
              )}
              {step.status === "in_progress" && (
                <div className="mt-2 h-1 w-40 overflow-hidden rounded-full bg-bg-card">
                  <div
                    className="h-full rounded-full bg-accent transition-all duration-500"
                    style={{ width: `${step.progress}%` }}
                  />
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
