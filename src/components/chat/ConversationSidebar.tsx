import { MessageSquare, Plus } from "lucide-react";
import {
  useConversations,
  useCreateConversation,
  useRenameConversation,
  useTogglePinConversation,
  useDeleteConversation,
} from "@/hooks/queries";
import { Button, Skeleton } from "@/components/ui";
import { EmptyState } from "@/components/common";
import { ConversationListItem } from "./ConversationListItem";

interface ConversationSidebarProps {
  repositoryId?: string;
  activeConversationId: string | null;
  onSelectConversation: (id: string) => void;
}

export function ConversationSidebar({
  repositoryId,
  activeConversationId,
  onSelectConversation,
}: ConversationSidebarProps) {
  const { data: conversations, isLoading } = useConversations(repositoryId);
  const createConversation = useCreateConversation();
  const renameConversation = useRenameConversation();
  const togglePinConversation = useTogglePinConversation();
  const deleteConversation = useDeleteConversation();

  const handleCreate = async () => {
    const conversation = await createConversation.mutateAsync({
      repositoryId: repositoryId ?? "global",
      title: "New conversation",
    });
    onSelectConversation(conversation.id);
  };

  const pinned = conversations?.filter((c) => c.isPinned) ?? [];
  const recent = conversations?.filter((c) => !c.isPinned) ?? [];

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-border px-3 py-3">
        <h2 className="text-sm font-semibold text-text-primary">Conversations</h2>
        <Button
          variant="ghost"
          size="sm"
          leftIcon={<Plus className="h-3.5 w-3.5" />}
          onClick={handleCreate}
          isLoading={createConversation.isPending}
        >
          New chat
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto px-2 py-2">
        {isLoading && (
          <div className="space-y-2 px-1 py-1">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        )}

        {!isLoading && conversations?.length === 0 && (
          <EmptyState
            icon={<MessageSquare className="h-5 w-5" />}
            title="No conversations yet"
            description="Start a new chat to begin exploring this repository."
            action={
              <Button
                variant="outline"
                size="sm"
                leftIcon={<Plus className="h-3.5 w-3.5" />}
                onClick={handleCreate}
              >
                New chat
              </Button>
            }
          />
        )}

        {!isLoading && pinned.length > 0 && (
          <div className="mb-3">
            <h3 className="mb-1 px-2.5 text-xxs font-semibold uppercase tracking-wide text-text-tertiary">
              Pinned
            </h3>
            <div className="space-y-0.5">
              {pinned.map((conversation) => (
                <ConversationListItem
                  key={conversation.id}
                  conversation={conversation}
                  isActive={conversation.id === activeConversationId}
                  onSelect={() => onSelectConversation(conversation.id)}
                  onRename={(title) =>
                    renameConversation.mutate({ id: conversation.id, title })
                  }
                  onTogglePin={() => togglePinConversation.mutate(conversation.id)}
                  onDelete={() => deleteConversation.mutate(conversation.id)}
                />
              ))}
            </div>
          </div>
        )}

        {!isLoading && recent.length > 0 && (
          <div>
            <h3 className="mb-1 px-2.5 text-xxs font-semibold uppercase tracking-wide text-text-tertiary">
              Recent
            </h3>
            <div className="space-y-0.5">
              {recent.map((conversation) => (
                <ConversationListItem
                  key={conversation.id}
                  conversation={conversation}
                  isActive={conversation.id === activeConversationId}
                  onSelect={() => onSelectConversation(conversation.id)}
                  onRename={(title) =>
                    renameConversation.mutate({ id: conversation.id, title })
                  }
                  onTogglePin={() => togglePinConversation.mutate(conversation.id)}
                  onDelete={() => deleteConversation.mutate(conversation.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
