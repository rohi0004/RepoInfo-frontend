export type AIProvider = "openai" | "claude" | "gemini" | "openrouter" | "ollama";

export type MessageRole = "user" | "assistant" | "system";

export type MessageStatus = "pending" | "streaming" | "complete" | "error" | "stopped";

export interface CodeReference {
  filePath: string;
  startLine: number;
  endLine: number;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  role: MessageRole;
  content: string;
  status: MessageStatus;
  createdAt: string;
  references?: CodeReference[];
  tokensUsed?: number;
  regeneratedFrom?: string;
}

export interface ChatConversation {
  id: string;
  repositoryId: string;
  title: string;
  isPinned: boolean;
  createdAt: string;
  updatedAt: string;
  messageCount: number;
  lastMessagePreview: string;
}

export interface SuggestedPrompt {
  id: string;
  label: string;
  prompt: string;
  icon: string;
}

export type AiStatus = "idle" | "thinking" | "streaming" | "error";

export interface ChatState {
  conversations: Record<string, ChatConversation>;
  conversationOrder: string[];
  messages: Record<string, ChatMessage[]>;
  activeConversationId: string | null;
  aiStatus: AiStatus;
  draftInput: string;
  selectedProvider: AIProvider | null;
  tokenUsage: {
    used: number;
    limit: number;
  };
}
