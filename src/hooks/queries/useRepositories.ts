import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { repositoryService } from "@/services";
import { useAppDispatch } from "@/store/hooks";
import { repositoriesReceived } from "@/store/slices/repositorySlice";
import { QUERY_KEYS } from "@/constants";

export function useRepositories() {
  const dispatch = useAppDispatch();
  const query = useQuery({
    queryKey: [QUERY_KEYS.REPOSITORIES],
    queryFn: () => repositoryService.list(),
  });

  useEffect(() => {
    if (query.data) dispatch(repositoriesReceived(query.data));
  }, [query.data, dispatch]);

  return query;
}
