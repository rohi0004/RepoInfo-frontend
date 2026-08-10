import { Link } from "react-router-dom";
import { FileQuestion } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ROUTES } from "@/constants";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-bg px-6 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-bg-card text-text-tertiary">
        <FileQuestion className="h-7 w-7" />
      </span>
      <h1 className="mt-6 text-5xl font-semibold text-text-primary">404</h1>
      <p className="mt-2 text-sm text-text-secondary">
        We couldn&apos;t find the page you&apos;re looking for.
      </p>
      <Link to={ROUTES.DASHBOARD} className="mt-6">
        <Button>Back to dashboard</Button>
      </Link>
    </div>
  );
}
