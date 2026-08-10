import type { ComponentType } from "react";
import { Network, Play, Shield, Sparkles } from "lucide-react";
import { useSuggestedPrompts } from "@/hooks/queries";
import { Skeleton } from "@/components/ui";

interface SuggestedPromptsProps {
  onSelect: (prompt: string) => void;
}

const ICON_MAP: Record<string, ComponentType<{ className?: string }>> = {
  network: Network,
  shield: Shield,
  play: Play,
  sparkles: Sparkles,
};

export function SuggestedPrompts({ onSelect }: SuggestedPromptsProps) {
  const { data: prompts, isLoading } = useSuggestedPrompts();

  if (isLoading) {
    return (
      <div className="flex flex-wrap justify-center gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-8 w-40 rounded-full" />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap justify-center gap-2">
      {prompts?.map((prompt) => {
        const Icon = ICON_MAP[prompt.icon] ?? Sparkles;
        return (
          <button
            key={prompt.id}
            type="button"
            onClick={() => onSelect(prompt.prompt)}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg-surface px-3.5 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:border-accent hover:bg-bg-card hover:text-text-primary"
          >
            <Icon className="h-3.5 w-3.5 text-accent" />
            {prompt.label}
          </button>
        );
      })}
    </div>
  );
}
