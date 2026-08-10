import { useState } from "react";
import { MoreHorizontal, Pin, PinOff, Pencil, Trash2 } from "lucide-react";
import type { ChatConversation } from "@/types";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  DropdownSeparator,
  Input,
} from "@/components/ui";
import { ConfirmDialog } from "@/components/feedback";
import { cn } from "@/lib/cn";
import { formatRelativeTime, truncate } from "@/lib/format";

interface ConversationListItemProps {
  conversation: ChatConversation;
  isActive: boolean;
  onSelect: () => void;
  onRename: (title: string) => void;
  onTogglePin: () => void;
  onDelete: () => void;
}

export function ConversationListItem({
  conversation,
  isActive,
  onSelect,
  onRename,
  onTogglePin,
  onDelete,
}: ConversationListItemProps) {
  const [isRenaming, setIsRenaming] = useState(false);
  const [draftTitle, setDraftTitle] = useState(conversation.title);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const commitRename = () => {
    const trimmed = draftTitle.trim();
    setIsRenaming(false);
    if (trimmed && trimmed !== conversation.title) {
      onRename(trimmed);
    } else {
      setDraftTitle(conversation.title);
    }
  };

  return (
    <div
      className={cn(
        "group flex items-center gap-2 rounded-md px-2.5 py-2 transition-colors",
        isActive ? "bg-accent-muted" : "hover:bg-bg-card",
      )}
    >
      {isRenaming ? (
        <div className="min-w-0 flex-1" onClick={(event) => event.stopPropagation()}>
          <Input
            autoFocus
            value={draftTitle}
            onChange={(event) => setDraftTitle(event.target.value)}
            onBlur={commitRename}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                commitRename();
              }
              if (event.key === "Escape") {
                setDraftTitle(conversation.title);
                setIsRenaming(false);
              }
            }}
            className="h-7 text-xs"
          />
        </div>
      ) : (
        <button type="button" onClick={onSelect} className="min-w-0 flex-1 text-left">
          <div className="flex items-center gap-1.5">
            {conversation.isPinned && (
              <Pin className="h-3 w-3 shrink-0 fill-current text-accent" />
            )}
            <span className="truncate text-sm font-medium text-text-primary">
              {conversation.title}
            </span>
          </div>
          <div className="mt-0.5 flex items-center gap-1.5">
            <span className="truncate text-xs text-text-secondary">
              {truncate(conversation.lastMessagePreview || "No messages yet", 60)}
            </span>
            <span className="shrink-0 text-xxs text-text-tertiary">
              {formatRelativeTime(conversation.updatedAt)}
            </span>
          </div>
        </button>
      )}

      {!isRenaming && (
        <Dropdown>
          <DropdownTrigger className="shrink-0 rounded-md p-1 text-text-tertiary opacity-0 transition-opacity hover:bg-bg-overlay hover:text-text-primary group-hover:opacity-100">
            <MoreHorizontal className="h-4 w-4" />
          </DropdownTrigger>
          <DropdownMenu align="end">
            <DropdownItem
              onClick={() => {
                setDraftTitle(conversation.title);
                setIsRenaming(true);
              }}
            >
              <Pencil className="h-3.5 w-3.5" />
              Rename
            </DropdownItem>
            <DropdownItem onClick={onTogglePin}>
              {conversation.isPinned ? (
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
            <DropdownSeparator />
            <DropdownItem destructive onClick={() => setIsConfirmOpen(true)}>
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      )}

      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={() => {
          setIsConfirmOpen(false);
          onDelete();
        }}
        title="Delete conversation?"
        description="This will permanently delete this conversation and all its messages."
        confirmLabel="Delete"
        destructive
      />
    </div>
  );
}
