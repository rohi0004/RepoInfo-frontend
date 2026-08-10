import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, User, AtSign } from "lucide-react";
import { registerSchema, type RegisterFormValues } from "@/utils/validation";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Checkbox } from "@/components/ui/Checkbox";
import { PasswordInput } from "@/components/forms/PasswordInput";
import { SocialAuthButtons } from "@/components/forms/SocialAuthButtons";
import { FormField } from "@/components/forms/FormField";
import { ROUTES } from "@/constants";

export default function RegisterPage() {
  const { register: registerUser, oauthLogin, isLoading } = useAuth();
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      displayName: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      acceptTerms: undefined,
    },
  });

  async function onSubmit(values: RegisterFormValues) {
    setFormError(null);
    try {
      await registerUser(values);
    } catch (err) {
      setFormError((err as { message?: string })?.message ?? "Unable to create account");
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-text-primary">Create your account</h1>
      <p className="mt-1.5 text-sm text-text-secondary">
        Start analyzing repositories in minutes.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
        <FormField label="Full name" htmlFor="displayName" required>
          <Input
            id="displayName"
            autoComplete="name"
            leftIcon={<User className="h-4 w-4" />}
            placeholder="Ada Lovelace"
            error={errors.displayName?.message}
            {...register("displayName")}
          />
        </FormField>

        <FormField label="Username" htmlFor="username" required>
          <Input
            id="username"
            autoComplete="username"
            leftIcon={<AtSign className="h-4 w-4" />}
            placeholder="ada"
            error={errors.username?.message}
            {...register("username")}
          />
        </FormField>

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

        <FormField
          label="Password"
          htmlFor="password"
          required
          hint="At least 8 characters, one uppercase letter and one number"
        >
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

        <Checkbox
          id="acceptTerms"
          label="I agree to the Terms of Service and Privacy Policy"
          {...register("acceptTerms")}
        />
        {errors.acceptTerms && (
          <p className="text-xs text-danger">{errors.acceptTerms.message}</p>
        )}

        {formError && <p className="text-sm text-danger">{formError}</p>}

        <Button type="submit" className="w-full" isLoading={isLoading}>
          Create account
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-border" />
        <span className="text-xs text-text-tertiary">or continue with</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <SocialAuthButtons onSelect={oauthLogin} isLoading={isLoading} />

      <p className="mt-8 text-center text-sm text-text-secondary">
        Already have an account?{" "}
        <Link to={ROUTES.LOGIN} className="font-medium text-accent hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
