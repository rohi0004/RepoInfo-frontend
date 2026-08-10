import { useCallback, useState } from "react";
import toast from "react-hot-toast";

export function useCopyToClipboard(resetDelayMs = 2000) {
  const [isCopied, setIsCopied] = useState(false);

  const copy = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), resetDelayMs);
      } catch {
        toast.error("Failed to copy to clipboard");
      }
    },
    [resetDelayMs],
  );

  return { isCopied, copy };
}
