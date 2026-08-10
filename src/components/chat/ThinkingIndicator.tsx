import { LoadingDots } from "@/components/loading";

export function ThinkingIndicator() {
  return (
    <div className="flex items-center gap-2 px-1 py-1.5">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-muted text-xxs font-semibold text-accent">
        AI
      </span>
      <LoadingDots label="Thinking" />
    </div>
  );
}
