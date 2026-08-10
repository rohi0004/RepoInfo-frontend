import { useQuery } from "@tanstack/react-query";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { repositoryService } from "@/services";
import { QUERY_KEYS } from "@/constants";

export function useRepositorySearch(query: string) {
  return useQuery({
    queryKey: [QUERY_KEYS.REPOSITORIES, "search", query],
    queryFn: () => repositoryService.search(query),
    enabled: query.trim().length > 0,
  });
}

export function useAddRepository() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (url: string) => repositoryService.addFromUrl(url),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.REPOSITORIES] });
    },
  });
}

export function useToggleFavorite() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => repositoryService.toggleFavorite(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.REPOSITORIES] });
    },
  });
}

export function useTogglePin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => repositoryService.togglePin(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.REPOSITORIES] });
    },
  });
}
