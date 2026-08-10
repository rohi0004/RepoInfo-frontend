import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Monitor, Moon, Sun } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/Card";
import { Select } from "@/components/ui/Select";
import { Switch } from "@/components/ui/Switch";
import { Label } from "@/components/ui/Label";
import { PageLoader } from "@/components/loading/PageLoader";
import { notify } from "@/components/feedback";
import { settingsService } from "@/services";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { themeChanged } from "@/store/slices/themeSlice";
import { settingsUpdated } from "@/store/slices/settingsSlice";
import { cn } from "@/lib/cn";
import type { SettingsState, Theme } from "@/types";

const THEME_OPTIONS: Array<{ value: Theme; label: string; icon: typeof Sun }> = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

export default function SettingsPage() {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  const currentTheme = useAppSelector((state) => state.theme.theme);
  const { data: settings, isLoading } = useQuery({
    queryKey: ["settings"],
    queryFn: () => settingsService.get(),
  });
  const [localSettings, setLocalSettings] = useState<SettingsState | null>(null);

  useEffect(() => {
    if (settings) setLocalSettings(settings);
  }, [settings]);

  const updateMutation = useMutation({
    mutationFn: (partial: Partial<SettingsState>) => settingsService.update(partial),
    onSuccess: (updated) => {
      dispatch(settingsUpdated(updated));
      queryClient.setQueryData(["settings"], updated);
      notify.success("Settings saved");
    },
  });

  function updateSetting<K extends keyof SettingsState>(key: K, value: SettingsState[K]) {
    setLocalSettings((prev) => (prev ? { ...prev, [key]: value } : prev));
    updateMutation.mutate({ [key]: value } as Partial<SettingsState>);
  }

  function handleThemeChange(theme: Theme) {
    dispatch(themeChanged(theme));
    updateSetting("theme", theme);
  }

  if (isLoading || !localSettings) return <PageLoader />;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeader
        title="Settings"
        description="Customize how RepoInfo looks and notifies you."
      />

      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>Choose how RepoInfo looks on this device.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Theme</Label>
            <div className="grid grid-cols-3 gap-3">
              {THEME_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleThemeChange(option.value)}
                  className={cn(
                    "flex flex-col items-center gap-2 rounded-lg border border-border p-3 text-sm transition-colors",
                    currentTheme === option.value
                      ? "border-accent bg-accent-muted text-accent"
                      : "text-text-secondary hover:bg-bg-card",
                  )}
                >
                  <option.icon className="h-4 w-4" />
                  {option.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-primary">Dense mode</p>
              <p className="text-xs text-text-secondary">
                Reduce spacing for higher information density.
              </p>
            </div>
            <Switch
              checked={localSettings.denseMode}
              onCheckedChange={(v) => updateSetting("denseMode", v)}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Editor</CardTitle>
          <CardDescription>Preferences for code and file viewers.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="fontSize">Editor font size</Label>
            <Select
              id="fontSize"
              value={String(localSettings.editorFontSize)}
              onChange={(e) => updateSetting("editorFontSize", Number(e.target.value))}
              options={[12, 13, 14, 15, 16, 18].map((size) => ({
                label: `${size}px`,
                value: String(size),
              }))}
            />
          </div>
          <div>
            <Label htmlFor="codeFont">Code font</Label>
            <Select
              id="codeFont"
              value={localSettings.codeFont}
              onChange={(e) => updateSetting("codeFont", e.target.value)}
              options={["JetBrains Mono", "Fira Code", "Source Code Pro", "SF Mono"].map(
                (font) => ({
                  label: font,
                  value: font,
                }),
              )}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Choose what you want to be notified about.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-text-primary">Email notifications</p>
            <Switch
              checked={localSettings.emailNotifications}
              onCheckedChange={(v) => updateSetting("emailNotifications", v)}
            />
          </div>
          <div className="flex items-center justify-between">
            <p className="text-sm text-text-primary">Push notifications</p>
            <Switch
              checked={localSettings.pushNotifications}
              onCheckedChange={(v) => updateSetting("pushNotifications", v)}
            />
          </div>
          <div className="flex items-center justify-between">
            <p className="text-sm text-text-primary">Weekly digest</p>
            <Switch
              checked={localSettings.weeklyDigest}
              onCheckedChange={(v) => updateSetting("weeklyDigest", v)}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
