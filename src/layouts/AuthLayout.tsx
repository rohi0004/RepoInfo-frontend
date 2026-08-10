import { Outlet } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { Logo } from "@/components/layout/Logo";

const HIGHLIGHTS = [
  "AI-powered architecture summaries for any repository",
  "Conversational chat grounded in your actual codebase",
  "Security and dependency insight before you merge",
];

export function AuthLayout() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col justify-between p-8">
        <Logo />
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
          <Outlet />
        </div>
        <p className="text-center text-xs text-text-tertiary">
          © 2026 RepoInfo. All rights reserved.
        </p>
      </div>
      <div className="relative hidden flex-col justify-center overflow-hidden border-l border-border bg-bg-surface p-12 lg:flex">
        <div className="max-w-md">
          <h2 className="text-2xl font-semibold leading-tight text-text-primary">
            Understand any codebase in minutes, not weeks.
          </h2>
          <p className="mt-3 text-sm text-text-secondary">
            RepoInfo analyzes structure, dependencies, and security so you can ship with
            confidence — then chat with an AI that already knows your repository.
          </p>
          <ul className="mt-8 space-y-3">
            {HIGHLIGHTS.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2.5 text-sm text-text-secondary"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
