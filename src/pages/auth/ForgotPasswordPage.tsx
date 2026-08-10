import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, MailCheck } from "lucide-react";
import { forgotPasswordSchema, type ForgotPasswordFormValues } from "@/utils/validation";
import { authService } from "@/services";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { FormField } from "@/components/forms/FormField";
import { EmptyState } from "@/components/common/EmptyState";
import { notify } from "@/components/feedback";
import { ROUTES } from "@/constants";

export default function ForgotPasswordPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  async function onSubmit(values: ForgotPasswordFormValues) {
    setIsSubmitting(true);
    try {
      await authService.forgotPassword(values);
      setSentTo(values.email);
    } catch {
      notify.error("Unable to send reset instructions");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (sentTo) {
    return (
      <EmptyState
        icon={<MailCheck className="h-6 w-6" />}
        title="Check your inbox"
        description={`We sent password reset instructions to ${sentTo}.`}
        action={
          <Link to={ROUTES.LOGIN}>
            <Button variant="outline">Back to sign in</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-text-primary">Forgot your password?</h1>
      <p className="mt-1.5 text-sm text-text-secondary">
        Enter your email and we&apos;ll send you instructions to reset it.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
        <FormField label="Email" htmlFor="email" required>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            leftIcon={<Mail className="h-4 w-4" />}
            placeholder="you@company.com"
            error={errors.email?.message}
            {...register("email")}
          />
        </FormField>

        <Button type="submit" className="w-full" isLoading={isSubmitting}>
          Send reset instructions
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-text-secondary">
        Remembered your password?{" "}
        <Link to={ROUTES.LOGIN} className="font-medium text-accent hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
