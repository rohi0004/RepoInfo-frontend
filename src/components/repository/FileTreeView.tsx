import { useState } from "react";
import { ChevronRight, File, Folder, FolderOpen } from "lucide-react";
import type { FileTreeNode } from "@/types";
import { cn } from "@/lib/cn";

const INDENT_PX = 14;

interface FileTreeRowProps {
  node: FileTreeNode;
  depth: number;
  selectedPath?: string | null;
  onSelectFile?: (node: FileTreeNode) => void;
}

function FileTreeRow({ node, depth, selectedPath, onSelectFile }: FileTreeRowProps) {
  const [isOpen, setIsOpen] = useState(depth === 0);
  const isDirectory = node.type === "directory";
  const isSelected = node.path === selectedPath;

  const handleClick = () => {
    if (isDirectory) {
      setIsOpen((prev) => !prev);
    } else {
      onSelectFile?.(node);
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleClick}
        style={{ paddingLeft: depth * INDENT_PX }}
        className={cn(
          "flex w-full items-center gap-1.5 rounded-md py-1 pr-2 text-left text-sm text-text-secondary transition-colors hover:bg-bg-card hover:text-text-primary",
          isSelected &&
            "bg-accent-muted text-accent hover:bg-accent-muted hover:text-accent",
        )}
      >
        {isDirectory ? (
          <ChevronRight
            className={cn(
              "h-3.5 w-3.5 shrink-0 transition-transform duration-150",
              isOpen && "rotate-90",
            )}
          />
        ) : (
          <span className="w-3.5 shrink-0" />
        )}
        {isDirectory ? (
          isOpen ? (
            <FolderOpen className="h-4 w-4 shrink-0 text-accent" />
          ) : (
            <Folder className="h-4 w-4 shrink-0 text-text-tertiary" />
          )
        ) : (
          <File className="h-4 w-4 shrink-0 text-text-tertiary" />
        )}
        <span className="truncate">{node.name}</span>
      </button>
      {isDirectory && isOpen && node.children && (
        <div>
          {node.children.map((child) => (
            <FileTreeRow
              key={child.id}
              node={child}
              depth={depth + 1}
              selectedPath={selectedPath}
              onSelectFile={onSelectFile}
            />
          ))}
        </div>
      )}
    </div>
  );
}

interface FileTreeViewProps {
  nodes: FileTreeNode[];
  selectedPath?: string | null;
  onSelectFile?: (node: FileTreeNode) => void;
}

export function FileTreeView({ nodes, selectedPath, onSelectFile }: FileTreeViewProps) {
  return (
    <div className="w-full">
      {nodes.map((node) => (
        <FileTreeRow
          key={node.id}
          node={node}
          depth={0}
          selectedPath={selectedPath}
          onSelectFile={onSelectFile}
        />
      ))}
    </div>
  );
}
