import { useEffect, useRef, type KeyboardEvent } from "react";
import { Bot, Check, ChevronDown, Send, Square } from "lucide-react";
import {
  Button,
  Textarea,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  DropdownSeparator,
} from "@/components/ui";
import { AI_PROVIDER_OPTIONS } from "@/constants";
import type { AIProvider } from "@/types";

interface ChatInputProps {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  onStop?: () => void;
  isStreaming?: boolean;
  disabled?: boolean;
  provider: AIProvider | null;
  onProviderChange: (provider: AIProvider | null) => void;
}

const MAX_HEIGHT_PX = 144; // roughly 6 lines

export function ChatInput({
  value,
  onChange,
  onSubmit,
  onStop,
  isStreaming,
  disabled,
  provider,
  onProviderChange,
}: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, MAX_HEIGHT_PX)}px`;
  }, [value]);

  const canSubmit = value.trim().length > 0 && !disabled;
  const providerLabel =
    AI_PROVIDER_OPTIONS.find((option) => option.value === provider)?.label ?? "Auto";

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (canSubmit) onSubmit();
    }
  };

  return (
    <div className="sticky bottom-0 border-t border-border bg-bg px-3 py-3">
      <div className="mb-2 flex items-center">
        <Dropdown>
          <DropdownTrigger
            disabled={disabled}
            className="flex items-center gap-1.5 rounded-full border border-border bg-bg-card px-2.5 py-1 text-xs font-medium text-text-secondary transition-colors hover:bg-bg-overlay hover:text-text-primary disabled:pointer-events-none disabled:opacity-50"
          >
            <Bot className="h-3.5 w-3.5" />
            {providerLabel}
            <ChevronDown className="h-3 w-3" />
          </DropdownTrigger>
          <DropdownMenu align="start" side="top">
            <DropdownItem onClick={() => onProviderChange(null)}>
              <span className="flex h-3.5 w-3.5 items-center justify-center">
                {provider === null && <Check className="h-3.5 w-3.5" />}
              </span>
              Auto
            </DropdownItem>
            <DropdownSeparator />
            {AI_PROVIDER_OPTIONS.map((option) => (
              <DropdownItem key={option.value} onClick={() => onProviderChange(option.value)}>
                <span className="flex h-3.5 w-3.5 items-center justify-center">
                  {provider === option.value && <Check className="h-3.5 w-3.5" />}
                </span>
                {option.label}
              </DropdownItem>
            ))}
          </DropdownMenu>
        </Dropdown>
      </div>
      <div className="flex items-end gap-2">
        <Textarea
          ref={textareaRef}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything about this repository..."
          rows={1}
          disabled={disabled}
          style={{ maxHeight: `${MAX_HEIGHT_PX}px`, overflowY: "auto" }}
          className="min-h-[2.25rem]"
        />
        {isStreaming ? (
          <Button
            variant="danger"
            size="icon"
            onClick={onStop}
            aria-label="Stop generating"
          >
            <Square className="h-4 w-4 fill-current" />
          </Button>
        ) : (
          <Button
            variant="primary"
            size="icon"
            onClick={onSubmit}
            disabled={!canSubmit}
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
