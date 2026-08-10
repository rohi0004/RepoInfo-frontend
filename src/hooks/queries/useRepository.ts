import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { repositoryService } from "@/services";
import { useAppDispatch } from "@/store/hooks";
import { repositoryReceived } from "@/store/slices/repositorySlice";
import { QUERY_KEYS } from "@/constants";

export function useRepository(repositoryId: string | undefined) {
  const dispatch = useAppDispatch();
  const query = useQuery({
    queryKey: [QUERY_KEYS.REPOSITORY, repositoryId],
    queryFn: () => repositoryService.getById(repositoryId as string),
    enabled: Boolean(repositoryId),
  });

  useEffect(() => {
    if (query.data) dispatch(repositoryReceived(query.data));
  }, [query.data, dispatch]);

  return query;
}

export function useRepositoryTree(repositoryId: string | undefined) {
  return useQuery({
    queryKey: [QUERY_KEYS.REPOSITORY_TREE, repositoryId],
    queryFn: () => repositoryService.getTree(repositoryId as string),
    enabled: Boolean(repositoryId),
  });
}

export function useArchitectureOverview(repositoryId: string | undefined) {
  return useQuery({
    queryKey: [QUERY_KEYS.ARCHITECTURE, repositoryId],
    queryFn: () => repositoryService.getArchitecture(repositoryId as string),
    enabled: Boolean(repositoryId),
  });
}

export function useDependencyGraph(repositoryId: string | undefined) {
  return useQuery({
    queryKey: [QUERY_KEYS.DEPENDENCY_GRAPH, repositoryId],
    queryFn: () => repositoryService.getDependencyGraph(repositoryId as string),
    enabled: Boolean(repositoryId),
  });
}

export function useSecurityReport(repositoryId: string | undefined) {
  return useQuery({
    queryKey: [QUERY_KEYS.SECURITY_REPORT, repositoryId],
    queryFn: () => repositoryService.getSecurityReport(repositoryId as string),
    enabled: Boolean(repositoryId),
  });
}

export function useRepositoryMetrics(repositoryId: string | undefined) {
  return useQuery({
    queryKey: [QUERY_KEYS.METRICS, repositoryId],
    queryFn: () => repositoryService.getMetrics(repositoryId as string),
    enabled: Boolean(repositoryId),
  });
}
