import { http } from "@/api/http";
import { streamSSE } from "@/api/sse";
import { ENDPOINTS } from "@/api/endpoints";
import { generateId } from "@/lib";
import type {
  AIProvider,
  ChatConversation,
  ChatMessage,
  PaginatedResponse,
  SuggestedPrompt,
} from "@/types";

interface StreamStartFrame {
  conversationId: string;
  messageId: string;
  repository: string;
}

interface StreamDeltaFrame {
  content: string;
}

interface StreamUsageFrame {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  latencyMs: number;
}

interface StreamDoneFrame {
  messageId: string;
  status: string;
  content: string;
}

interface StreamErrorFrame {
  message: string;
}

interface StreamOptions {
  signal?: AbortSignal;
  provider?: AIProvider | null;
}

export const chatService = {
  async listConversations(repositoryId?: string): Promise<ChatConversation[]> {
    const params: Record<string, unknown> = { pageSize: 100 };
    if (repositoryId) params.repositoryId = repositoryId;
    const page = await http.get<PaginatedResponse<ChatConversation>>(
      ENDPOINTS.CHAT.CONVERSATIONS,
      { params },
    );
    return page.items;
  },

  async getConversation(id: string): Promise<ChatConversation> {
    return http.get<ChatConversation>(ENDPOINTS.CHAT.CONVERSATION_BY_ID(id));
  },

  async createConversation(
    repositoryId: string,
    title: string,
  ): Promise<ChatConversation> {
    return http.post<ChatConversation, { repositoryId: string; title: string }>(
      ENDPOINTS.CHAT.CONVERSATIONS,
      { repositoryId, title },
    );
  },

  async renameConversation(id: string, title: string): Promise<ChatConversation> {
    return http.patch<ChatConversation, { title: string }>(
      ENDPOINTS.CHAT.CONVERSATION_BY_ID(id),
      { title },
    );
  },

  async togglePinConversation(id: string): Promise<ChatConversation> {
    return http.post<ChatConversation>(`${ENDPOINTS.CHAT.CONVERSATION_BY_ID(id)}/pin`);
  },

  async toggleSaveConversation(id: string): Promise<ChatConversation> {
    return http.post<ChatConversation>(`${ENDPOINTS.CHAT.CONVERSATION_BY_ID(id)}/save`);
  },

  async deleteConversation(id: string): Promise<void> {
    await http.delete(ENDPOINTS.CHAT.CONVERSATION_BY_ID(id));
  },

  async getMessages(conversationId: string): Promise<ChatMessage[]> {
    const page = await http.get<PaginatedResponse<ChatMessage>>(
      ENDPOINTS.CHAT.MESSAGES(conversationId),
      { params: { pageSize: 200 } },
    );
    return page.items;
  },

  /**
   * Local-only user message creation. The backend persists the user message
   * server-side while streaming; a subsequent refetch will surface the
   * canonical row.
   */
  async sendMessage(conversationId: string, content: string): Promise<ChatMessage> {
    return {
      id: generateId("msg"),
      conversationId,
      role: "user",
      content,
      status: "complete",
      createdAt: new Date().toISOString(),
    };
  },

  /**
   * Streams the assistant reply via SSE. Yields the *accumulated* content
   * after each delta and returns the finalized `ChatMessage` on completion.
   */
  async *streamAssistantReply(
    conversationId: string,
    userContent: string,
    options: StreamOptions = {},
  ): AsyncGenerator<string, ChatMessage, void> {
    const body: Record<string, unknown> = { content: userContent, stream: true };
    if (options.provider) body.provider = options.provider;

    const events = streamSSE(ENDPOINTS.CHAT.MESSAGES(conversationId), {
      method: "POST",
      body,
      signal: options.signal,
    });

    let assistantMessageId: string | null = null;
    let accumulated = "";
    let tokensUsed = 0;

    for await (const frame of events) {
      if (!frame.data) continue;
      let payload: unknown;
      try {
        payload = JSON.parse(frame.data);
      } catch {
        continue;
      }

      switch (frame.event) {
        case "start": {
          const f = payload as StreamStartFrame;
          assistantMessageId = f.messageId;
          break;
        }
        case "delta": {
          const f = payload as StreamDeltaFrame;
          if (f.content) {
            accumulated += f.content;
            yield accumulated;
          }
          break;
        }
        case "usage": {
          const f = payload as StreamUsageFrame;
          tokensUsed = f.totalTokens;
          break;
        }
        case "done": {
          const f = payload as StreamDoneFrame;
          accumulated = f.content || accumulated;
          if (!assistantMessageId) assistantMessageId = f.messageId;
          break;
        }
        case "error": {
          const f = payload as StreamErrorFrame;
          throw Object.assign(new Error(f.message || "Stream error"), {
            code: "STREAM_ERROR",
            statusCode: 500,
          });
        }
      }
    }

    return {
      id: assistantMessageId ?? generateId("msg"),
      conversationId,
      role: "assistant",
      content: accumulated,
      status: "complete",
      createdAt: new Date().toISOString(),
      tokensUsed: tokensUsed || undefined,
    };
  },

  async *regenerateMessage(
    conversationId: string,
    messageId: string,
    options: StreamOptions = {},
  ): AsyncGenerator<string, ChatMessage, void> {
    const events = streamSSE(
      ENDPOINTS.CHAT.REGENERATE(conversationId, messageId),
      { method: "POST", signal: options.signal },
    );

    let accumulated = "";
    for await (const frame of events) {
      if (!frame.data) continue;
      let payload: unknown;
      try {
        payload = JSON.parse(frame.data);
      } catch {
        continue;
      }
      if (frame.event === "delta") {
        const f = payload as StreamDeltaFrame;
        accumulated += f.content ?? "";
        yield accumulated;
      } else if (frame.event === "error") {
        const f = payload as StreamErrorFrame;
        throw new Error(f.message || "Stream error");
      }
    }
    return {
      id: messageId,
      conversationId,
      role: "assistant",
      content: accumulated,
      status: "complete",
      createdAt: new Date().toISOString(),
    };
  },

  async getSuggestedPrompts(): Promise<SuggestedPrompt[]> {
    return http.get<SuggestedPrompt[]>("/chat/prompt-templates");
  },
};
