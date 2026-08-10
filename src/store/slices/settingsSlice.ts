import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { SettingsState } from "@/types";

const initialState: SettingsState = {
  theme: "dark",
  editorFontSize: 14,
  denseMode: false,
  codeFont: "JetBrains Mono",
  emailNotifications: true,
  pushNotifications: true,
  weeklyDigest: true,
  language: "en",
};

const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    settingsReceived(_state, action: PayloadAction<SettingsState>) {
      return action.payload;
    },
    settingsUpdated(state, action: PayloadAction<Partial<SettingsState>>) {
      return { ...state, ...action.payload };
    },
  },
});

export const { settingsReceived, settingsUpdated } = settingsSlice.actions;
export default settingsSlice.reducer;
