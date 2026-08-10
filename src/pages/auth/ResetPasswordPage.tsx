import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import { resetPasswordSchema, type ResetPasswordFormValues } from "@/utils/validation";
import { authService } from "@/services";
import { Button } from "@/components/ui/Button";
import { PasswordInput } from "@/components/forms/PasswordInput";
import { FormField } from "@/components/forms/FormField";
import { EmptyState } from "@/components/common/EmptyState";
import { notify } from "@/components/feedback";
import { ROUTES } from "@/constants";

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const token = searchParams.get("token") ?? "";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  async function onSubmit(values: ResetPasswordFormValues) {
    setIsSubmitting(true);
    try {
      await authService.resetPassword({ token, password: values.password });
      setIsDone(true);
      setTimeout(() => navigate(ROUTES.LOGIN), 2000);
    } catch {
      notify.error("This reset link is invalid or has expired");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isDone) {
    return (
      <EmptyState
        icon={<CheckCircle2 className="h-6 w-6 text-success" />}
        title="Password updated"
        description="Redirecting you to sign in…"
      />
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-text-primary">Set a new password</h1>
      <p className="mt-1.5 text-sm text-text-secondary">
        Choose a strong password you haven&apos;t used before.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
        <FormField label="New password" htmlFor="password" required>
          <PasswordInput
            id="password"
            autoComplete="new-password"
            placeholder="••••••••"
            error={errors.password?.message}
            {...register("password")}
          />
        </FormField>

        <FormField label="Confirm password" htmlFor="confirmPassword" required>
          <PasswordInput
            id="confirmPassword"
            autoComplete="new-password"
            placeholder="••••••••"
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
          />
        </FormField>

        <Button type="submit" className="w-full" isLoading={isSubmitting}>
          Reset password
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-text-secondary">
        <Link to={ROUTES.LOGIN} className="font-medium text-accent hover:underline">
          Back to sign in
        </Link>
      </p>
    </div>
  );
}
