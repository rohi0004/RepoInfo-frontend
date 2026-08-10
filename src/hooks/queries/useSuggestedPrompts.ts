import { useQuery } from "@tanstack/react-query";
import { chatService } from "@/services";

export function useSuggestedPrompts() {
  return useQuery({
    queryKey: ["suggested-prompts"],
    queryFn: () => chatService.getSuggestedPrompts(),
    staleTime: Infinity,
  });
}
