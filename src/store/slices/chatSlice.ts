import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AiStatus, AIProvider, ChatConversation, ChatMessage, ChatState } from "@/types";

const initialState: ChatState = {
  conversations: {},
  conversationOrder: [],
  messages: {},
  activeConversationId: null,
  aiStatus: "idle",
  draftInput: "",
  selectedProvider: "openrouter",
  tokenUsage: { used: 1240, limit: 20000 },
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    conversationsReceived(state, action: PayloadAction<ChatConversation[]>) {
      for (const conversation of action.payload) {
        state.conversations[conversation.id] = conversation;
        if (!state.conversationOrder.includes(conversation.id)) {
          state.conversationOrder.push(conversation.id);
        }
      }
      state.conversationOrder.sort((a, b) => {
        const convA = state.conversations[a];
        const convB = state.conversations[b];
        return new Date(convB.updatedAt).getTime() - new Date(convA.updatedAt).getTime();
      });
    },
    conversationUpserted(state, action: PayloadAction<ChatConversation>) {
      state.conversations[action.payload.id] = action.payload;
      if (!state.conversationOrder.includes(action.payload.id)) {
        state.conversationOrder.unshift(action.payload.id);
      }
    },
    conversationRemoved(state, action: PayloadAction<string>) {
      delete state.conversations[action.payload];
      delete state.messages[action.payload];
      state.conversationOrder = state.conversationOrder.filter(
        (id) => id !== action.payload,
      );
      if (state.activeConversationId === action.payload)
        state.activeConversationId = null;
    },
    activeConversationSet(state, action: PayloadAction<string | null>) {
      state.activeConversationId = action.payload;
    },
    messagesReceived(
      state,
      action: PayloadAction<{ conversationId: string; messages: ChatMessage[] }>,
    ) {
      state.messages[action.payload.conversationId] = action.payload.messages;
    },
    messageAppended(state, action: PayloadAction<ChatMessage>) {
      const list = state.messages[action.payload.conversationId] ?? [];
      state.messages[action.payload.conversationId] = [...list, action.payload];
    },
    messageStreamUpdated(
      state,
      action: PayloadAction<{
        conversationId: string;
        messageId: string;
        content: string;
      }>,
    ) {
      const list = state.messages[action.payload.conversationId];
      if (!list) return;
      const index = list.findIndex((m) => m.id === action.payload.messageId);
      if (index === -1) return;
      list[index] = {
        ...list[index],
        content: action.payload.content,
        status: "streaming",
      };
    },
    messageFinalized(
      state,
      action: PayloadAction<{ conversationId: string; message: ChatMessage }>,
    ) {
      const list = state.messages[action.payload.conversationId] ?? [];
      const index = list.findIndex((m) => m.id === action.payload.message.id);
      if (index === -1) {
        state.messages[action.payload.conversationId] = [...list, action.payload.message];
      } else {
        list[index] = action.payload.message;
      }
    },
    aiStatusChanged(state, action: PayloadAction<AiStatus>) {
      state.aiStatus = action.payload;
    },
    draftInputChanged(state, action: PayloadAction<string>) {
      state.draftInput = action.payload;
    },
    providerChanged(state, action: PayloadAction<AIProvider | null>) {
      state.selectedProvider = action.payload;
    },
  },
});

export const {
  conversationsReceived,
  conversationUpserted,
  conversationRemoved,
  activeConversationSet,
  messagesReceived,
  messageAppended,
  messageStreamUpdated,
  messageFinalized,
  aiStatusChanged,
  draftInputChanged,
  providerChanged,
} = chatSlice.actions;

export default chatSlice.reducer;
