import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Laptop, Smartphone, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Avatar } from "@/components/ui/Avatar";
import { FormField } from "@/components/forms/FormField";
import { PasswordInput } from "@/components/forms/PasswordInput";
import { PageLoader } from "@/components/loading/PageLoader";
import { notify } from "@/components/feedback";
import { userService } from "@/services";
import { useAppDispatch } from "@/store/hooks";
import { userUpdated } from "@/store/slices/authSlice";
import { useAuth } from "@/hooks/useAuth";
import { QUERY_KEYS } from "@/constants";
import { formatDateTime } from "@/lib/format";
import {
  changePasswordSchema,
  profileSchema,
  type ChangePasswordFormValues,
  type ProfileFormValues,
} from "@/utils/validation";

export default function ProfilePage() {
  const { user } = useAuth();
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  const { data: sessions, isLoading: isLoadingSessions } = useQuery({
    queryKey: [QUERY_KEYS.USER, "sessions"],
    queryFn: () => userService.getSessions(),
  });

  const {
    register: registerProfile,
    handleSubmit: handleProfileSubmit,
    reset: resetProfile,
    formState: { errors: profileErrors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { displayName: "", username: "", bio: "" },
  });

  useEffect(() => {
    if (user) {
      resetProfile({
        displayName: user.displayName,
        username: user.username,
        bio: user.bio ?? "",
      });
    }
  }, [user, resetProfile]);

  const updateProfileMutation = useMutation({
    mutationFn: (values: ProfileFormValues) => userService.updateProfile(values),
    onSuccess: (updatedUser) => {
      dispatch(userUpdated(updatedUser));
      notify.success("Profile updated");
    },
  });

  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    reset: resetPassword,
    formState: { errors: passwordErrors },
  } = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
  });

  const changePasswordMutation = useMutation({
    mutationFn: (values: ChangePasswordFormValues) =>
      userService.changePassword(values.currentPassword, values.newPassword),
    onSuccess: () => {
      notify.success("Password updated");
      resetPassword();
    },
  });

  const revokeSessionMutation = useMutation({
    mutationFn: (id: string) => userService.revokeSession(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.USER, "sessions"] });
      notify.success("Session revoked");
    },
  });

  if (!user) return <PageLoader />;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeader
        title="Profile"
        description="Manage your public profile and account details."
      />

      <Card>
        <CardHeader>
          <CardTitle>Personal information</CardTitle>
          <CardDescription>This information may be visible to your team.</CardDescription>
        </CardHeader>
        <form
          onSubmit={handleProfileSubmit((values) => updateProfileMutation.mutate(values))}
        >
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar name={user.displayName} src={user.avatarUrl} size="xl" />
              <div>
                <p className="text-sm font-medium text-text-primary">
                  {user.displayName}
                </p>
                <p className="text-xs text-text-secondary">{user.email}</p>
              </div>
            </div>
            <FormField label="Display name" htmlFor="displayName" required>
              <Input
                id="displayName"
                error={profileErrors.displayName?.message}
                {...registerProfile("displayName")}
              />
            </FormField>
            <FormField label="Username" htmlFor="username" required>
              <Input
                id="username"
                error={profileErrors.username?.message}
                {...registerProfile("username")}
              />
            </FormField>
            <FormField label="Bio" htmlFor="bio" hint="Max 280 characters">
              <Textarea
                id="bio"
                rows={3}
                error={profileErrors.bio?.message}
                {...registerProfile("bio")}
              />
            </FormField>
          </CardContent>
          <CardFooter className="justify-end">
            <Button type="submit" isLoading={updateProfileMutation.isPending}>
              Save changes
            </Button>
          </CardFooter>
        </form>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Change password</CardTitle>
          <CardDescription>
            Choose a strong password you haven&apos;t used before.
          </CardDescription>
        </CardHeader>
        <form
          onSubmit={handlePasswordSubmit((values) =>
            changePasswordMutation.mutate(values),
          )}
        >
          <CardContent className="space-y-4">
            <FormField label="Current password" htmlFor="currentPassword" required>
              <PasswordInput
                id="currentPassword"
                error={passwordErrors.currentPassword?.message}
                {...registerPassword("currentPassword")}
              />
            </FormField>
            <FormField label="New password" htmlFor="newPassword" required>
              <PasswordInput
                id="newPassword"
                error={passwordErrors.newPassword?.message}
                {...registerPassword("newPassword")}
              />
            </FormField>
            <FormField label="Confirm new password" htmlFor="confirmPassword" required>
              <PasswordInput
                id="confirmPassword"
                error={passwordErrors.confirmPassword?.message}
                {...registerPassword("confirmPassword")}
              />
            </FormField>
          </CardContent>
          <CardFooter className="justify-end">
            <Button type="submit" isLoading={changePasswordMutation.isPending}>
              Update password
            </Button>
          </CardFooter>
        </form>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Active sessions</CardTitle>
          <CardDescription>Devices currently signed in to your account.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {isLoadingSessions && (
            <p className="text-sm text-text-secondary">Loading sessions…</p>
          )}
          {sessions?.map((session) => (
            <div
              key={session.id}
              className="flex items-center justify-between rounded-md border border-border p-3"
            >
              <div className="flex items-center gap-3">
                {session.device.toLowerCase().includes("iphone") ? (
                  <Smartphone className="h-4 w-4 text-text-tertiary" />
                ) : (
                  <Laptop className="h-4 w-4 text-text-tertiary" />
                )}
                <div>
                  <p className="text-sm text-text-primary">
                    {session.device}{" "}
                    {session.current && (
                      <span className="text-xs text-success">(this device)</span>
                    )}
                  </p>
                  <p className="text-xs text-text-secondary">
                    {session.location} · Last active {formatDateTime(session.lastActive)}
                  </p>
                </div>
              </div>
              {!session.current && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => revokeSessionMutation.mutate(session.id)}
                  aria-label="Revoke session"
                >
                  <Trash2 className="h-4 w-4 text-danger" />
                </Button>
              )}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
