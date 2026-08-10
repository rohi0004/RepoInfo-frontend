import { useEffect, useRef } from "react";
import { MessageSquare } from "lucide-react";
import type { AiStatus, ChatMessage } from "@/types";
import { EmptyState } from "@/components/common";
import { ChatBubble } from "./ChatBubble";
import { ThinkingIndicator } from "./ThinkingIndicator";

interface ChatMessageListProps {
  messages: ChatMessage[];
  aiStatus: AiStatus;
}

export function ChatMessageList({ messages, aiStatus }: ChatMessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const lastMessage = messages[messages.length - 1];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, lastMessage?.content]);

  if (messages.length === 0) {
    return (
      <div className="flex flex-1 items-center justify-center overflow-y-auto">
        <EmptyState
          icon={<MessageSquare className="h-5 w-5" />}
          title="No messages yet"
          description="Start the conversation by asking a question below."
        />
      </div>
    );
  }

  const showThinkingIndicator =
    aiStatus === "thinking" &&
    !(lastMessage?.role === "assistant" && lastMessage.status === "streaming");

  return (
    <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
      {messages.map((message) => (
        <ChatBubble key={message.id} message={message} />
      ))}
      {showThinkingIndicator && <ThinkingIndicator />}
      <div ref={bottomRef} />
    </div>
  );
}
