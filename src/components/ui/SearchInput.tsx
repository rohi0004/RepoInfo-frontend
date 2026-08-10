import { forwardRef, type InputHTMLAttributes } from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/cn";

interface SearchInputProps extends InputHTMLAttributes<HTMLInputElement> {
  onClear?: () => void;
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({ className, onClear, value, ...props }, ref) => {
    return (
      <div className="relative flex items-center">
        <Search className="pointer-events-none absolute left-3 h-4 w-4 text-text-tertiary" />
        <input
          ref={ref}
          value={value}
          className={cn(
            "h-9 w-full rounded-md border border-border bg-bg-surface pl-9 pr-9 text-sm text-text-primary placeholder:text-text-tertiary",
            "transition-colors duration-150 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent",
            className,
          )}
          {...props}
        />
        {Boolean(value) && onClear && (
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear search"
            className="absolute right-2.5 rounded p-0.5 text-text-tertiary hover:text-text-primary"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    );
  },
);

SearchInput.displayName = "SearchInput";
