import { Link } from "react-router-dom";
import { ServerCrash } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ROUTES } from "@/constants";

export default function ServerErrorPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-bg px-6 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-danger-muted text-danger">
        <ServerCrash className="h-7 w-7" />
      </span>
      <h1 className="mt-6 text-5xl font-semibold text-text-primary">500</h1>
      <p className="mt-2 text-sm text-text-secondary">
        Something went wrong on our end. Please try again shortly.
      </p>
      <div className="mt-6 flex gap-3">
        <Button variant="outline" onClick={() => window.location.reload()}>
          Reload page
        </Button>
        <Link to={ROUTES.DASHBOARD}>
          <Button>Back to dashboard</Button>
        </Link>
      </div>
    </div>
  );
}
