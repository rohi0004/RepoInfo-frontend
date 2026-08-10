import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Theme } from "@/types";

interface ThemeState {
  theme: Theme;
}

const initialState: ThemeState = {
  theme: "dark",
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    themeChanged(state, action: PayloadAction<Theme>) {
      state.theme = action.payload;
    },
  },
});

export const { themeChanged } = themeSlice.actions;
export default themeSlice.reducer;
