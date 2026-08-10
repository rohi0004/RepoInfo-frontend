import { Check, Copy, RotateCcw, RotateCw } from "lucide-react";
import { motion } from "framer-motion";
import type { ChatMessage } from "@/types";
import { Badge, Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { useCopyToClipboard } from "@/hooks";
import { MarkdownViewer } from "./MarkdownViewer";
import { ThinkingIndicator } from "./ThinkingIndicator";

interface ChatBubbleProps {
  message: ChatMessage;
  onRegenerate?: (messageId: string) => void;
  onContinue?: (messageId: string) => void;
}

export function ChatBubble({ message, onRegenerate, onContinue }: ChatBubbleProps) {
  const { isCopied, copy } = useCopyToClipboard();
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-xl rounded-tr-sm bg-accent-muted px-3.5 py-2.5">
          <p className="whitespace-pre-wrap break-words text-sm text-text-primary">
            {message.content}
          </p>
        </div>
      </div>
    );
  }

  const isEmptyStreaming = message.status === "streaming" && message.content.length === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.15 }}
      className="flex flex-col items-start gap-1.5"
    >
      <div className="w-full max-w-[92%] rounded-xl rounded-tl-sm border border-border bg-bg-surface px-3.5 py-2.5">
        {isEmptyStreaming ? (
          <ThinkingIndicator />
        ) : (
          <div className="flex flex-col">
            <MarkdownViewer content={message.content} />
            {message.status === "streaming" && (
              <span className="ml-0.5 inline-block h-4 w-1.5 animate-pulse-dot bg-text-secondary" />
            )}
          </div>
        )}

        {message.references && message.references.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {message.references.map((ref) => (
              <Badge
                key={`${ref.filePath}:${ref.startLine}-${ref.endLine}`}
                variant="outline"
              >
                {ref.filePath}:{ref.startLine}-{ref.endLine}
              </Badge>
            ))}
          </div>
        )}
      </div>

      {(message.status === "complete" || message.status === "stopped") && (
        <div className="flex items-center gap-1 pl-1">
          <button
            type="button"
            onClick={() => copy(message.content)}
            className={cn(
              "inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-xxs text-text-tertiary transition-colors",
              "hover:bg-bg-card hover:text-text-secondary",
            )}
          >
            {isCopied ? (
              <Check className="h-3 w-3 text-success" />
            ) : (
              <Copy className="h-3 w-3" />
            )}
            {isCopied ? "Copied" : "Copy"}
          </button>

          {message.status === "complete" && onRegenerate && (
            <button
              type="button"
              onClick={() => onRegenerate(message.id)}
              className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-xxs text-text-tertiary transition-colors hover:bg-bg-card hover:text-text-secondary"
            >
              <RotateCcw className="h-3 w-3" />
              Regenerate
            </button>
          )}

          {message.status === "stopped" && (
            <Button
              variant="outline"
              size="sm"
              leftIcon={<RotateCw className="h-3.5 w-3.5" />}
              onClick={() => onContinue?.(message.id)}
              className="ml-1"
            >
              Continue generating
            </Button>
          )}

          {typeof message.tokensUsed === "number" && (
            <Badge variant="default" className="ml-1">
              {message.tokensUsed} tokens
            </Badge>
          )}
        </div>
      )}
    </motion.div>
  );
}
