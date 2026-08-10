import type { ReactNode } from "react";
import { BrowserRouter } from "react-router-dom";
import { ReduxProvider } from "./ReduxProvider";
import { QueryProvider } from "./QueryProvider";
import { ThemeProvider } from "./ThemeProvider";
import { ToasterProvider } from "./ToasterProvider";
import { CommandPaletteProvider } from "@/contexts/CommandPaletteContext";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ReduxProvider>
      <QueryProvider>
        <ThemeProvider>
          <BrowserRouter>
            <CommandPaletteProvider>
              {children}
              <ToasterProvider />
            </CommandPaletteProvider>
          </BrowserRouter>
        </ThemeProvider>
      </QueryProvider>
    </ReduxProvider>
  );
}
