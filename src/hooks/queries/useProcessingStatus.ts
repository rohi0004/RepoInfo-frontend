import { useQuery } from "@tanstack/react-query";
import { repositoryService } from "@/services";
import { QUERY_KEYS } from "@/constants";

export function useProcessingStatus(repositoryId: string | undefined) {
  return useQuery({
    queryKey: [QUERY_KEYS.REPOSITORY, repositoryId, "processing"],
    queryFn: () => repositoryService.getProcessingStatus(repositoryId as string),
    enabled: Boolean(repositoryId),
    refetchInterval: (query) => {
      const stage = query.state.data?.processingStage;
      return stage === "completed" || stage === "failed" ? false : 1200;
    },
  });
}
