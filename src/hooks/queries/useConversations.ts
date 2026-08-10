import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { chatService } from "@/services";
import { useAppDispatch } from "@/store/hooks";
import {
  conversationRemoved,
  conversationUpserted,
  conversationsReceived,
} from "@/store/slices/chatSlice";
import { QUERY_KEYS } from "@/constants";

export function useConversations(repositoryId?: string) {
  const dispatch = useAppDispatch();
  const query = useQuery({
    queryKey: [QUERY_KEYS.CONVERSATIONS, repositoryId ?? "all"],
    queryFn: () => chatService.listConversations(repositoryId),
  });

  useEffect(() => {
    if (query.data) dispatch(conversationsReceived(query.data));
  }, [query.data, dispatch]);

  return query;
}

export function useCreateConversation() {
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: ({ repositoryId, title }: { repositoryId: string; title: string }) =>
      chatService.createConversation(repositoryId, title),
    onSuccess: (conversation) => {
      dispatch(conversationUpserted(conversation));
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CONVERSATIONS] });
    },
  });
}

export function useRenameConversation() {
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: ({ id, title }: { id: string; title: string }) =>
      chatService.renameConversation(id, title),
    onSuccess: (conversation) => dispatch(conversationUpserted(conversation)),
  });
}

export function useTogglePinConversation() {
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: (id: string) => chatService.togglePinConversation(id),
    onSuccess: (conversation) => dispatch(conversationUpserted(conversation)),
  });
}

export function useDeleteConversation() {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => chatService.deleteConversation(id),
    onSuccess: (_, id) => {
      dispatch(conversationRemoved(id));
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CONVERSATIONS] });
    },
  });
}
