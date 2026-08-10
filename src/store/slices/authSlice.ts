import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthState, AuthTokens, User } from "@/types";

const initialState: AuthState = {
  user: null,
  tokens: null,
  status: "idle",
  error: null,
  pendingEmail: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    authLoading(state) {
      state.status = "loading";
      state.error = null;
    },
    authSucceeded(state, action: PayloadAction<{ user: User; tokens: AuthTokens }>) {
      state.status = "authenticated";
      state.user = action.payload.user;
      state.tokens = action.payload.tokens;
      state.error = null;
      state.pendingEmail = null;
    },
    authFailed(state, action: PayloadAction<string>) {
      state.status = "error";
      state.error = action.payload;
    },
    authLoggedOut(state) {
      state.status = "unauthenticated";
      state.user = null;
      state.tokens = null;
      state.error = null;
      state.pendingEmail = null;
    },
    setPendingEmail(state, action: PayloadAction<string | null>) {
      state.pendingEmail = action.payload;
    },
    userUpdated(state, action: PayloadAction<User>) {
      state.user = action.payload;
    },
    clearAuthError(state) {
      state.error = null;
    },
  },
});

export const {
  authLoading,
  authSucceeded,
  authFailed,
  authLoggedOut,
  setPendingEmail,
  userUpdated,
  clearAuthError,
} = authSlice.actions;

export default authSlice.reducer;
