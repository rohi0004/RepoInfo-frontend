import { useNavigate } from "react-router-dom";
import { PageHeader } from "@/components/common/PageHeader";
import { ConversationSidebar } from "@/components/chat";
import { useAppSelector } from "@/store/hooks";
import { buildRoute, ROUTES } from "@/constants";

export default function ChatHistoryPage() {
  const navigate = useNavigate();
  const activeConversationId = useAppSelector((state) => state.chat.activeConversationId);
  const conversations = useAppSelector((state) => state.chat.conversations);

  function handleSelect(conversationId: string) {
    const conversation = conversations[conversationId];
    if (!conversation) return;
    navigate(
      buildRoute(ROUTES.WORKSPACE_CHAT, {
        repoId: conversation.repositoryId,
        conversationId,
      }),
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeader
        title="Chat history"
        description="Every conversation you've had across all repositories."
      />
      <div className="rounded-xl border border-border bg-bg-surface">
        <ConversationSidebar
          activeConversationId={activeConversationId}
          onSelectConversation={handleSelect}
        />
      </div>
    </div>
  );
}
