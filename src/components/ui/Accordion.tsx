import { createContext, useContext, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

interface AccordionContextValue {
  openItems: Set<string>;
  toggle: (id: string) => void;
}

const AccordionContext = createContext<AccordionContextValue | null>(null);

function useAccordionContext(): AccordionContextValue {
  const context = useContext(AccordionContext);
  if (!context)
    throw new Error("Accordion compound components must be used within <Accordion>");
  return context;
}

export function Accordion({
  children,
  defaultOpen = [],
  allowMultiple = true,
  className,
}: {
  children: ReactNode;
  defaultOpen?: string[];
  allowMultiple?: boolean;
  className?: string;
}) {
  const [openItems, setOpenItems] = useState(new Set(defaultOpen));

  const toggle = (id: string) => {
    setOpenItems((prev) => {
      const next = new Set(allowMultiple ? prev : []);
      if (prev.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <AccordionContext.Provider value={{ openItems, toggle }}>
      <div className={cn("divide-y divide-border", className)}>{children}</div>
    </AccordionContext.Provider>
  );
}

export function AccordionItem({
  id,
  title,
  children,
  className,
}: {
  id: string;
  title: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const { openItems, toggle } = useAccordionContext();
  const isOpen = openItems.has(id);

  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => toggle(id)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-2 py-3 text-left text-sm font-medium text-text-primary"
      >
        {title}
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-text-secondary transition-transform duration-150",
            isOpen && "rotate-180",
          )}
        />
      </button>
      {isOpen && (
        <div className="animate-slide-up pb-3 text-sm text-text-secondary">
          {children}
        </div>
      )}
    </div>
  );
}
