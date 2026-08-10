import { Link } from "react-router-dom";
import {
  ArrowRight,
  GitBranch,
  MessageSquareCode,
  Network,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { Button } from "@/components/ui/Button";
import { ROUTES } from "@/constants";

const FEATURES = [
  {
    icon: Network,
    title: "Architecture at a glance",
    description:
      "RepoInfo maps layers, entry points, and module boundaries automatically, so you understand a new codebase in minutes.",
  },
  {
    icon: MessageSquareCode,
    title: "Chat grounded in your code",
    description:
      "Ask questions and get answers backed by the actual repository — with citations to the exact files and lines.",
  },
  {
    icon: ShieldCheck,
    title: "Security before you merge",
    description:
      "Automatic vulnerability scanning surfaces critical issues in dependencies and code before they reach production.",
  },
  {
    icon: GitBranch,
    title: "Dependency intelligence",
    description:
      "Visualize internal and external dependencies, spot outdated or vulnerable packages, and understand blast radius.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-bg">
      <header className="sticky top-0 z-30 border-b border-border bg-bg/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <Logo />
          <nav className="hidden items-center gap-6 text-sm text-text-secondary md:flex">
            <Link to={ROUTES.PRICING} className="hover:text-text-primary">
              Pricing
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <Link to={ROUTES.LOGIN}>
              <Button variant="ghost" size="sm">
                Sign in
              </Button>
            </Link>
            <Link to={ROUTES.REGISTER}>
              <Button size="sm">Get started</Button>
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg-card px-3 py-1 text-xs font-medium text-accent">
          <Sparkles className="h-3.5 w-3.5" />
          AI-powered repository intelligence
        </span>
        <h1 className="mt-6 text-4xl font-semibold leading-tight text-text-primary md:text-5xl">
          Understand any codebase in minutes, not weeks.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base text-text-secondary">
          RepoInfo analyzes structure, dependencies, and security for any GitHub
          repository — then lets you chat with an AI that already knows the code inside
          and out.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Link to={ROUTES.REGISTER}>
            <Button size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
              Start analyzing for free
            </Button>
          </Link>
          <Link to={ROUTES.PRICING}>
            <Button size="lg" variant="outline">
              View pricing
            </Button>
          </Link>
        </div>
      </section>

      <section className="border-t border-border bg-bg-surface py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <div key={feature.title}>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-muted text-accent">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-text-primary">
                {feature.title}
              </h3>
              <p className="mt-1.5 text-sm text-text-secondary">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-text-tertiary md:flex-row">
          <Logo iconOnly className="opacity-70" />
          <p>© 2026 RepoInfo. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
