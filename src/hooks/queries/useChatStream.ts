import { useCallback, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { chatService } from "@/services";
import { useAppDispatch } from "@/store/hooks";
import {
  aiStatusChanged,
  messageAppended,
  messageFinalized,
  messageStreamUpdated,
} from "@/store/slices/chatSlice";
import { generateId } from "@/lib";
import { QUERY_KEYS } from "@/constants";
import type { AIProvider, ChatMessage } from "@/types";

export function useMessages(conversationId: string | undefined) {
  return useQuery({
    queryKey: [QUERY_KEYS.MESSAGES, conversationId],
    queryFn: () => chatService.getMessages(conversationId as string),
    enabled: Boolean(conversationId),
  });
}

export function useChatStream(conversationId: string | undefined) {
  const dispatch = useAppDispatch();
  const abortRef = useRef<AbortController | null>(null);

  useEffect(
    () => () => {
      abortRef.current?.abort();
    },
    [],
  );

  const sendMessage = useCallback(
    async (content: string, provider?: AIProvider | null) => {
      if (!conversationId) return;
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      const userMessage = await chatService.sendMessage(conversationId, content);
      dispatch(messageAppended(userMessage));

      const placeholderId = generateId("msg");
      const placeholder: ChatMessage = {
        id: placeholderId,
        conversationId,
        role: "assistant",
        content: "",
        status: "streaming",
        createdAt: new Date().toISOString(),
      };
      dispatch(messageAppended(placeholder));
      dispatch(aiStatusChanged("thinking"));

      const generator = chatService.streamAssistantReply(conversationId, content, {
        signal: controller.signal,
        provider,
      });

      try {
        dispatch(aiStatusChanged("streaming"));
        let result = await generator.next();
        while (!result.done) {
          if (controller.signal.aborted) break;
          dispatch(
            messageStreamUpdated({
              conversationId,
              messageId: placeholderId,
              content: result.value,
            }),
          );
          result = await generator.next();
        }
        if (result.done && result.value) {
          dispatch(
            messageFinalized({
              conversationId,
              message: { ...result.value, id: placeholderId },
            }),
          );
        }
      } catch (err) {
        const aborted =
          controller.signal.aborted ||
          (err as { name?: string })?.name === "AbortError";
        if (!aborted) {
          const message =
            (err as { message?: string })?.message ?? "Failed to stream response";
          dispatch(aiStatusChanged("error"));
          toast.error(message);
          return;
        }
      } finally {
        dispatch(aiStatusChanged("idle"));
      }
    },
    [conversationId, dispatch],
  );

  const stop = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    dispatch(aiStatusChanged("idle"));
  }, [dispatch]);

  return { sendMessage, stop };
}
