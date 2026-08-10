import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormValues } from "@/utils/validation";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Checkbox } from "@/components/ui/Checkbox";
import { PasswordInput } from "@/components/forms/PasswordInput";
import { SocialAuthButtons } from "@/components/forms/SocialAuthButtons";
import { FormField } from "@/components/forms/FormField";
import { Mail } from "lucide-react";
import { ROUTES } from "@/constants";

export default function LoginPage() {
  const { login, oauthLogin, isLoading } = useAuth();
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", rememberMe: false },
  });

  async function onSubmit(values: LoginFormValues) {
    setFormError(null);
    try {
      await login(values);
    } catch (err) {
      setFormError((err as { message?: string })?.message ?? "Unable to sign in");
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-text-primary">Welcome back</h1>
      <p className="mt-1.5 text-sm text-text-secondary">
        Sign in to continue to RepoInfo.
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

        <FormField label="Password" htmlFor="password" required>
          <PasswordInput
            id="password"
            autoComplete="current-password"
            placeholder="••••••••"
            error={errors.password?.message}
            {...register("password")}
          />
        </FormField>

        <div className="flex items-center justify-between">
          <Checkbox id="rememberMe" label="Remember me" {...register("rememberMe")} />
          <Link
            to={ROUTES.FORGOT_PASSWORD}
            className="text-sm text-accent hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        {formError && <p className="text-sm text-danger">{formError}</p>}

        <Button type="submit" className="w-full" isLoading={isLoading}>
          Sign in
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-border" />
        <span className="text-xs text-text-tertiary">or continue with</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <SocialAuthButtons onSelect={oauthLogin} isLoading={isLoading} />

      <p className="mt-8 text-center text-sm text-text-secondary">
        Don&apos;t have an account?{" "}
        <Link to={ROUTES.REGISTER} className="font-medium text-accent hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  );
}
