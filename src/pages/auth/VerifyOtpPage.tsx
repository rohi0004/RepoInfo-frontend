import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authService } from "@/services";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { authSucceeded } from "@/store/slices/authSlice";
import { setAuthTokens } from "@/api/client";
import { Button } from "@/components/ui/Button";
import { OtpInput } from "@/components/forms/OtpInput";
import { notify } from "@/components/feedback";
import { ROUTES } from "@/constants";

export default function VerifyOtpPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const pendingEmail = useAppSelector((state) => state.auth.pendingEmail);
  const [otp, setOtp] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);

  async function handleVerify() {
    if (otp.length !== 6) {
      setError("Enter the 6-digit code");
      return;
    }
    setIsSubmitting(true);
    setError(undefined);
    try {
      const { user, tokens } = await authService.verifyOtp({
        email: pendingEmail ?? "",
        otp,
      });
      setAuthTokens(tokens);
      dispatch(authSucceeded({ user, tokens }));
      notify.success("Verification complete");
      navigate(ROUTES.DASHBOARD);
    } catch (err) {
      setError((err as { message?: string })?.message ?? "Invalid verification code");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleResend() {
    setIsResending(true);
    try {
      await authService.resendOtp(pendingEmail ?? "");
      notify.success("A new code has been sent");
    } finally {
      setIsResending(false);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-text-primary">Verify your email</h1>
      <p className="mt-1.5 text-sm text-text-secondary">
        Enter the 6-digit code we sent to{" "}
        <span className="text-text-primary">{pendingEmail ?? "your email address"}</span>.
      </p>

      <div className="mt-8">
        <OtpInput value={otp} onChange={setOtp} error={error} />
      </div>

      <Button className="mt-6 w-full" onClick={handleVerify} isLoading={isSubmitting}>
        Verify
      </Button>

      <p className="mt-6 text-center text-sm text-text-secondary">
        Didn&apos;t receive a code?{" "}
        <button
          type="button"
          onClick={handleResend}
          disabled={isResending}
          className="font-medium text-accent hover:underline disabled:opacity-50"
        >
          Resend code
        </button>
      </p>

      <p className="mt-2 text-center text-sm text-text-secondary">
        <Link to={ROUTES.LOGIN} className="hover:underline">
          Back to sign in
        </Link>
      </p>
    </div>
  );
}
