import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type WorkspaceTab =
  "overview" | "explorer" | "architecture" | "dependencies" | "security" | "metrics";

interface WorkspaceContextValue {
  activeTab: WorkspaceTab;
  setActiveTab: (tab: WorkspaceTab) => void;
  selectedFilePath: string | null;
  setSelectedFilePath: (path: string | null) => void;
  selectedFilePaths: string[];
  toggleSelectedFilePath: (path: string) => void;
  clearSelectedFilePaths: () => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("overview");
  const [selectedFilePath, setSelectedFilePath] = useState<string | null>(null);
  const [selectedFilePaths, setSelectedFilePaths] = useState<string[]>([]);

  const toggleSelectedFilePath = (path: string) => {
    setSelectedFilePaths((prev) =>
      prev.includes(path) ? prev.filter((p) => p !== path) : [...prev, path],
    );
  };

  const clearSelectedFilePaths = () => setSelectedFilePaths([]);

  const value = useMemo(
    () => ({
      activeTab,
      setActiveTab,
      selectedFilePath,
      setSelectedFilePath,
      selectedFilePaths,
      toggleSelectedFilePath,
      clearSelectedFilePaths,
    }),
    [activeTab, selectedFilePath, selectedFilePaths],
  );

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components -- context + hook colocated intentionally
export function useWorkspace(): WorkspaceContextValue {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error("useWorkspace must be used within a WorkspaceProvider");
  }
  return context;
}
