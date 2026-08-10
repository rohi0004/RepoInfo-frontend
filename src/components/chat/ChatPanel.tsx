import { useCallback, useEffect, useRef, useState } from "react";
import {
  Download,
  FileText,
  MoreHorizontal,
  Pencil,
  Pin,
  PinOff,
  Trash2,
} from "lucide-react";
import type { AIProvider, ChatMessage } from "@/types";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  activeConversationSet,
  aiStatusChanged,
  messageAppended,
  messageFinalized,
  messagesReceived,
  messageStreamUpdated,
  providerChanged,
} from "@/store/slices/chatSlice";
import {
  useConversations,
  useCreateConversation,
  useRenameConversation,
  useTogglePinConversation,
  useDeleteConversation,
  useMessages,
  useChatStream,
} from "@/hooks/queries";
import { chatService } from "@/services";
import { generateId } from "@/lib";
import { cn } from "@/lib/cn";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  DropdownSeparator,
  Input,
} from "@/components/ui";
import { ConfirmDialog, notify } from "@/components/feedback";
import { ChatMessageList } from "./ChatMessageList";
import { SuggestedPrompts } from "./SuggestedPrompts";
import { ChatInput } from "./ChatInput";

interface ChatPanelProps {
  repositoryId: string;
  initialConversationId?: string;
}

function buildMarkdownExport(messages: ChatMessage[]): string {
  return messages
    .map(
      (message) =>
        `## ${message.role === "user" ? "User" : "Assistant"}\n\n${message.content}`,
    )
    .join("\n\n");
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function buildPrintableHtml(title: string, messages: ChatMessage[]): string {
  const body = messages
    .map(
      (message) => `
      <div class="message">
        <div class="role">${message.role === "user" ? "User" : "Assistant"}</div>
        <pre class="content">${escapeHtml(message.content)}</pre>
      </div>`,
    )
    .join("\n");

  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<title>${escapeHtml(title)}</title>
<style>
  body { background: #ffffff; color: #1a1a1a; font-family: -apple-system, "Segoe UI", sans-serif; padding: 32px; max-width: 780px; margin: 0 auto; }
  h1 { font-size: 18px; margin-bottom: 24px; }
  .message { margin-bottom: 20px; padding-bottom: 16px; border-bottom: 1px solid #ddd; }
  .role { font-weight: 600; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #555; margin-bottom: 8px; }
  .content { white-space: pre-wrap; word-wrap: break-word; font-family: "SFMono-Regular", Consolas, monospace; font-size: 12.5px; line-height: 1.6; margin: 0; }
  @media print {
    body { padding: 0; }
  }
</style>
</head>
<body>
<h1>${escapeHtml(title)}</h1>
${body}
</body>
</html>`;
}

export function ChatPanel({ repositoryId, initialConversationId }: ChatPanelProps) {
  const dispatch = useAppDispatch();
  const [activeConversationId, setActiveConversationId] = useState<string | null>(
    initialConversationId ?? null,
  );
  const [input, setInput] = useState("");
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState("");
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);

  const hasAutoSelectedRef = useRef(false);
  const bootstrapAbortRef = useRef(false);
  const seededConversationsRef = useRef<Set<string>>(new Set());

  const { data: conversations } = useConversations(repositoryId);
  const createConversation = useCreateConversation();
  const renameConversation = useRenameConversation();
  const togglePinConversation = useTogglePinConversation();
  const deleteConversation = useDeleteConversation();

  const { data: fetchedMessages } = useMessages(activeConversationId ?? undefined);

  const messages = useAppSelector((state) =>
    activeConversationId ? (state.chat.messages[activeConversationId] ?? []) : [],
  );
  const aiStatus = useAppSelector((state) => state.chat.aiStatus);
  const selectedProvider = useAppSelector((state) => state.chat.selectedProvider);
  const conversation = useAppSelector((state) =>
    activeConversationId ? state.chat.conversations[activeConversationId] : undefined,
  );

  const { sendMessage, stop } = useChatStream(activeConversationId ?? undefined);

  // Auto-select the most recent conversation once, when none is active yet.
  useEffect(() => {
    if (activeConversationId || hasAutoSelectedRef.current) return;
    if (conversations && conversations.length > 0) {
      hasAutoSelectedRef.current = true;
      setActiveConversationId(conversations[0].id);
    }
  }, [conversations, activeConversationId]);

  useEffect(() => {
    dispatch(activeConversationSet(activeConversationId));
  }, [activeConversationId, dispatch]);

  // Seed redux with the fetched history for a conversation the first time it loads, so
  // `state.chat.messages[id]` (the live render source) has the prior messages to build on.
  // Only seeded once per conversation id so a later refetch never clobbers in-progress
  // streaming state that useChatStream has since written directly into redux.
  useEffect(() => {
    if (!activeConversationId || !fetchedMessages) return;
    if (seededConversationsRef.current.has(activeConversationId)) return;
    seededConversationsRef.current.add(activeConversationId);
    dispatch(
      messagesReceived({
        conversationId: activeConversationId,
        messages: fetchedMessages,
      }),
    );
  }, [activeConversationId, fetchedMessages, dispatch]);

  // Bootstraps a streamed assistant reply for a conversation that was just created this tick,
  // replicating useChatStream's dispatch sequence directly against a known conversationId
  // (useChatStream(activeConversationId) still reflects the *previous* render's id here).
  const sendBootstrapMessage = useCallback(
    async (conversationId: string, content: string, provider?: AIProvider | null) => {
      bootstrapAbortRef.current = false;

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

      const generator = chatService.streamAssistantReply(conversationId, content, { provider });
      let result = await generator.next();
      dispatch(aiStatusChanged("streaming"));

      while (!result.done) {
        if (bootstrapAbortRef.current) break;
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
      dispatch(aiStatusChanged("idle"));
    },
    [dispatch],
  );

  const handleSubmit = useCallback(async () => {
    const content = input.trim();
    if (!content) return;

    if (!activeConversationId) {
      const title = content.slice(0, 40);
      const created = await createConversation.mutateAsync({ repositoryId, title });
      setActiveConversationId(created.id);
      setInput("");
      await sendBootstrapMessage(created.id, content, selectedProvider);
      return;
    }

    setInput("");
    await sendMessage(content, selectedProvider);
  }, [
    input,
    activeConversationId,
    repositoryId,
    createConversation,
    sendBootstrapMessage,
    sendMessage,
    selectedProvider,
  ]);

  const handleStop = useCallback(() => {
    bootstrapAbortRef.current = true;
    stop();
  }, [stop]);

  const handleRenameSubmit = useCallback(() => {
    setIsEditingTitle(false);
    const trimmed = titleDraft.trim();
    if (activeConversationId && trimmed && trimmed !== conversation?.title) {
      renameConversation.mutate({ id: activeConversationId, title: trimmed });
    }
  }, [activeConversationId, titleDraft, conversation, renameConversation]);

  const handleDelete = useCallback(() => {
    if (!activeConversationId) return;
    deleteConversation.mutate(activeConversationId, {
      onSuccess: () => setActiveConversationId(null),
    });
    setIsDeleteConfirmOpen(false);
  }, [activeConversationId, deleteConversation]);

  const handleExportMarkdown = useCallback(() => {
    const markdown = buildMarkdownExport(messages);
    const blob = new Blob([markdown], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "conversation.md";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
    notify.success("Exported as Markdown");
  }, [messages]);

  const handleExportPdf = useCallback(() => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      notify.error("Unable to open print window. Please allow pop-ups and try again.");
      return;
    }
    const html = buildPrintableHtml(conversation?.title ?? "Conversation", messages);
    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();
    setTimeout(() => {
      printWindow.focus();
      printWindow.print();
    }, 300);
    notify.success("Opened print dialog for PDF export");
  }, [conversation, messages]);

  const isEmpty = !activeConversationId && messages.length === 0;
  const isStreaming = aiStatus === "streaming" || aiStatus === "thinking";

  return (
    <div className="flex h-full flex-col bg-bg">
      <div className="flex shrink-0 items-center justify-between border-b border-border px-4 py-3">
        {isEditingTitle ? (
          <Input
            autoFocus
            value={titleDraft}
            onChange={(event) => setTitleDraft(event.target.value)}
            onBlur={handleRenameSubmit}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                handleRenameSubmit();
              }
              if (event.key === "Escape") setIsEditingTitle(false);
            }}
            className="h-7 max-w-[240px] text-sm"
          />
        ) : (
          <h2 className="truncate text-sm font-semibold text-text-primary">
            {conversation?.title ?? "New conversation"}
          </h2>
        )}

        <Dropdown>
          <DropdownTrigger className="rounded-md p-1.5 text-text-tertiary transition-colors hover:bg-bg-card hover:text-text-primary">
            <MoreHorizontal className="h-4 w-4" />
          </DropdownTrigger>
          <DropdownMenu align="end">
            <DropdownItem
              onClick={() => {
                if (!conversation) return;
                setTitleDraft(conversation.title);
                setIsEditingTitle(true);
              }}
              className={cn(!conversation && "pointer-events-none opacity-40")}
            >
              <Pencil className="h-3.5 w-3.5" />
              Rename
            </DropdownItem>
            <DropdownItem
              onClick={() =>
                activeConversationId && togglePinConversation.mutate(activeConversationId)
              }
              className={cn(!conversation && "pointer-events-none opacity-40")}
            >
              {conversation?.isPinned ? (
                <>
                  <PinOff className="h-3.5 w-3.5" />
                  Unpin
                </>
              ) : (
                <>
                  <Pin className="h-3.5 w-3.5" />
                  Pin
                </>
              )}
            </DropdownItem>
            <DropdownItem
              destructive
              onClick={() => setIsDeleteConfirmOpen(true)}
              className={cn(!conversation && "pointer-events-none opacity-40")}
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </DropdownItem>
            <DropdownSeparator />
            <DropdownItem
              onClick={handleExportMarkdown}
              className={cn(messages.length === 0 && "pointer-events-none opacity-40")}
            >
              <Download className="h-3.5 w-3.5" />
              Export as Markdown
            </DropdownItem>
            <DropdownItem
              onClick={handleExportPdf}
              className={cn(messages.length === 0 && "pointer-events-none opacity-40")}
            >
              <FileText className="h-3.5 w-3.5" />
              Export as PDF
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </div>

      {isEmpty ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 overflow-y-auto px-6 py-10">
          <p className="text-sm text-text-secondary">
            Ask anything about this repository
          </p>
          <SuggestedPrompts onSelect={(prompt) => setInput(prompt)} />
        </div>
      ) : (
        <ChatMessageList messages={messages} aiStatus={aiStatus} />
      )}

      <ChatInput
        value={input}
        onChange={setInput}
        onSubmit={handleSubmit}
        onStop={handleStop}
        isStreaming={isStreaming}
        disabled={createConversation.isPending}
        provider={selectedProvider}
        onProviderChange={(provider) => dispatch(providerChanged(provider))}
      />

      <ConfirmDialog
        isOpen={isDeleteConfirmOpen}
        onClose={() => setIsDeleteConfirmOpen(false)}
        onConfirm={handleDelete}
        title="Delete conversation?"
        description="This will permanently delete this conversation and all its messages."
        confirmLabel="Delete"
        destructive
        isLoading={deleteConversation.isPending}
      />
    </div>
  );
}
