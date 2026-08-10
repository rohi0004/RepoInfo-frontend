import { type AnchorHTMLAttributes, type HTMLAttributes, type ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/cn";
import { useCopyToClipboard } from "@/hooks";

interface MarkdownViewerProps {
  content: string;
}

function CodeBlock({ className, children }: { className?: string; children: ReactNode }) {
  const { isCopied, copy } = useCopyToClipboard();
  const languageMatch = /language-(\w+)/.exec(className ?? "");
  const language = languageMatch?.[1] ?? "text";
  const codeText = String(children).replace(/\n$/, "");

  return (
    <div className="my-3 overflow-hidden rounded-lg border border-border bg-bg">
      <div className="flex items-center justify-between border-b border-border px-3 py-1.5">
        <span className="text-xxs font-medium uppercase tracking-wide text-text-tertiary">
          {language}
        </span>
        <button
          type="button"
          onClick={() => copy(codeText)}
          className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-xxs text-text-secondary transition-colors hover:bg-bg-card hover:text-text-primary"
        >
          {isCopied ? (
            <Check className="h-3 w-3 text-success" />
          ) : (
            <Copy className="h-3 w-3" />
          )}
          {isCopied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-3 text-xs leading-relaxed">
        <code className={className}>{children}</code>
      </pre>
    </div>
  );
}

const components: Components = {
  p: ({ children }) => (
    <p className="mb-2 text-sm leading-relaxed text-text-primary last:mb-0">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="mb-2 list-disc space-y-1 pl-5 text-sm text-text-primary last:mb-0">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-2 list-decimal space-y-1 pl-5 text-sm text-text-primary last:mb-0">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="text-sm leading-relaxed text-text-primary">{children}</li>
  ),
  h1: ({ children }) => (
    <h1 className="mb-2 mt-4 text-lg font-semibold text-text-primary first:mt-0">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="mb-2 mt-4 text-base font-semibold text-text-primary first:mt-0">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mb-1.5 mt-3 text-sm font-semibold text-text-primary first:mt-0">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="mb-1.5 mt-3 text-sm font-semibold text-text-secondary first:mt-0">
      {children}
    </h4>
  ),
  a: ({ href, children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-accent underline-offset-2 hover:underline"
      {...props}
    >
      {children}
    </a>
  ),
  blockquote: ({ children }) => (
    <blockquote className="mb-2 border-l-2 border-border pl-3 text-sm italic text-text-secondary last:mb-0">
      {children}
    </blockquote>
  ),
  table: ({ children }) => (
    <div className="mb-2 overflow-x-auto rounded-md border border-border last:mb-0">
      <table className="w-full border-collapse text-xs">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border-b border-border bg-bg-card px-2.5 py-1.5 text-left font-semibold text-text-primary">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border-b border-border px-2.5 py-1.5 text-text-secondary">
      {children}
    </td>
  ),
  pre: ({ children }) => <>{children}</>,
  code: ({
    className,
    children,
    ...props
  }: HTMLAttributes<HTMLElement> & { className?: string }) => {
    const isBlock = /language-/.test(className ?? "");
    if (!isBlock) {
      return (
        <code
          className={cn(
            "rounded bg-bg-card px-1 py-0.5 text-xxs text-text-primary",
            className,
          )}
          {...props}
        >
          {children}
        </code>
      );
    }
    return <CodeBlock className={className}>{children}</CodeBlock>;
  },
};

export function MarkdownViewer({ content }: MarkdownViewerProps) {
  return (
    <div className="max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeHighlight]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
