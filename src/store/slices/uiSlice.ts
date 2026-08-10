import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { UiState } from "@/types";
import { CHAT_PANEL_DEFAULT_WIDTH } from "@/constants";

const initialState: UiState = {
  sidebarCollapsed: false,
  rightPanelCollapsed: false,
  commandPaletteOpen: false,
  activeModal: null,
  chatPanelWidth: CHAT_PANEL_DEFAULT_WIDTH,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    sidebarToggled(state) {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    rightPanelToggled(state) {
      state.rightPanelCollapsed = !state.rightPanelCollapsed;
    },
    commandPaletteToggled(state, action: PayloadAction<boolean | undefined>) {
      state.commandPaletteOpen = action.payload ?? !state.commandPaletteOpen;
    },
    modalOpened(state, action: PayloadAction<string>) {
      state.activeModal = action.payload;
    },
    modalClosed(state) {
      state.activeModal = null;
    },
    chatPanelWidthChanged(state, action: PayloadAction<number>) {
      state.chatPanelWidth = action.payload;
    },
  },
});

export const {
  sidebarToggled,
  rightPanelToggled,
  commandPaletteToggled,
  modalOpened,
  modalClosed,
  chatPanelWidthChanged,
} = uiSlice.actions;
export default uiSlice.reducer;
