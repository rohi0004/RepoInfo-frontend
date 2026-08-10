import { Outlet, useParams } from "react-router-dom";
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import { Navbar } from "@/components/layout/Navbar";
import { WorkspaceHeader } from "@/components/repository/WorkspaceHeader";
import { WorkspaceSidebar } from "@/components/repository/WorkspaceSidebar";
import { RightContextPanel } from "@/components/repository/RightContextPanel";
import { ChatPanel } from "@/components/chat/ChatPanel";
import { WorkspaceProvider } from "@/contexts/WorkspaceContext";
import { ErrorBoundary } from "@/components/common/ErrorBoundary";
import { CommandPalette } from "@/components/navigation/CommandPalette";
import { useAppSelector } from "@/store/hooks";
import { cn } from "@/lib/cn";

export function WorkspaceLayout() {
  const { repoId, conversationId } = useParams<{
    repoId: string;
    conversationId?: string;
  }>();
  const rightPanelCollapsed = useAppSelector((state) => state.ui.rightPanelCollapsed);

  if (!repoId) return null;

  return (
    <WorkspaceProvider>
      <div className="flex h-screen flex-col bg-bg">
        <Navbar />
        <WorkspaceHeader repositoryId={repoId} />
        <div className="flex-1 overflow-hidden">
          <PanelGroup direction="horizontal">
            <Panel defaultSize={16} minSize={12} maxSize={26} className="hidden md:block">
              <WorkspaceSidebar repositoryId={repoId} />
            </Panel>
            <PanelResizeHandle className="hidden w-px bg-border transition-colors hover:bg-accent md:block" />
            <Panel defaultSize={54} minSize={30}>
              <div className="h-full overflow-y-auto">
                <ErrorBoundary>
                  <Outlet />
                </ErrorBoundary>
              </div>
            </Panel>
            <PanelResizeHandle className="w-px bg-border transition-colors hover:bg-accent" />
            <Panel
              defaultSize={30}
              minSize={22}
              className={cn(rightPanelCollapsed && "!hidden lg:!flex")}
            >
              <PanelGroup direction="horizontal">
                <Panel minSize={40}>
                  <ChatPanel
                    repositoryId={repoId}
                    initialConversationId={conversationId}
                  />
                </Panel>
                {!rightPanelCollapsed && (
                  <>
                    <PanelResizeHandle className="hidden w-px bg-border transition-colors hover:bg-accent xl:block" />
                    <Panel defaultSize={38} minSize={24} className="hidden xl:block">
                      <RightContextPanel repositoryId={repoId} />
                    </Panel>
                  </>
                )}
              </PanelGroup>
            </Panel>
          </PanelGroup>
        </div>
      </div>
      <CommandPalette />
    </WorkspaceProvider>
  );
}
