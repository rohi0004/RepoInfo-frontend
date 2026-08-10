import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AppNotification, NotificationState } from "@/types";

const initialState: NotificationState = {
  items: [],
  unreadCount: 0,
};

function recomputeUnread(state: NotificationState) {
  state.unreadCount = state.items.filter((n) => !n.read).length;
}

const notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {
    notificationsReceived(state, action: PayloadAction<AppNotification[]>) {
      state.items = action.payload;
      recomputeUnread(state);
    },
    notificationMarkedRead(state, action: PayloadAction<string>) {
      const item = state.items.find((n) => n.id === action.payload);
      if (item) item.read = true;
      recomputeUnread(state);
    },
    allNotificationsMarkedRead(state) {
      state.items = state.items.map((n) => ({ ...n, read: true }));
      recomputeUnread(state);
    },
  },
});

export const {
  notificationsReceived,
  notificationMarkedRead,
  allNotificationsMarkedRead,
} = notificationSlice.actions;
export default notificationSlice.reducer;
