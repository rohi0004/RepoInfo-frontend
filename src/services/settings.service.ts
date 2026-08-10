import { http } from "@/api/http";
import { ENDPOINTS } from "@/api/endpoints";
import type { SettingsState } from "@/types";

export const settingsService = {
  async get(): Promise<SettingsState> {
    return http.get<SettingsState>(ENDPOINTS.SETTINGS.BASE);
  },

  async update(partial: Partial<SettingsState>): Promise<SettingsState> {
    return http.patch<SettingsState, Partial<SettingsState>>(
      ENDPOINTS.SETTINGS.BASE,
      partial,
    );
  },
};
