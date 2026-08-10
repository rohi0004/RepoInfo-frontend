import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { authService } from "@/services";
import { Button } from "@/components/ui/Button";
import { ROUTES } from "@/constants";

type VerificationState = "verifying" | "success" | "error";

export default function VerifyEmailPage() {
  const [searchParams] = useSearchParams();
  const [state, setState] = useState<VerificationState>("verifying");

  useEffect(() => {
    const token = searchParams.get("token") ?? "";
    authService
      .verifyEmail(token)
      .then(() => setState("success"))
      .catch(() => setState("error"));
  }, [searchParams]);

  return (
    <div className="flex flex-col items-center text-center">
      {state === "verifying" && (
        <>
          <Loader2 className="h-8 w-8 animate-spin text-accent" />
          <h1 className="mt-4 text-xl font-semibold text-text-primary">
            Verifying your email…
          </h1>
          <p className="mt-1.5 text-sm text-text-secondary">
            This will only take a moment.
          </p>
        </>
      )}
      {state === "success" && (
        <>
          <CheckCircle2 className="h-10 w-10 text-success" />
          <h1 className="mt-4 text-xl font-semibold text-text-primary">Email verified</h1>
          <p className="mt-1.5 text-sm text-text-secondary">
            Your email address has been confirmed.
          </p>
          <Link to={ROUTES.DASHBOARD} className="mt-6">
            <Button>Continue to dashboard</Button>
          </Link>
        </>
      )}
      {state === "error" && (
        <>
          <XCircle className="h-10 w-10 text-danger" />
          <h1 className="mt-4 text-xl font-semibold text-text-primary">
            Verification failed
          </h1>
          <p className="mt-1.5 text-sm text-text-secondary">
            This link is invalid or has expired.
          </p>
          <Link to={ROUTES.LOGIN} className="mt-6">
            <Button variant="outline">Back to sign in</Button>
          </Link>
        </>
      )}
    </div>
  );
}
