import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  authFailed,
  authLoading,
  authLoggedOut,
  authSucceeded,
  setPendingEmail,
} from "@/store/slices/authSlice";
import { authService } from "@/services";
import { setAuthTokens } from "@/api/client";
import { ROUTES } from "@/constants";
import type { LoginCredentials, OAuthProvider, RegisterPayload } from "@/types";

export function useAuth() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user, status, error, pendingEmail } = useAppSelector((state) => state.auth);

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      dispatch(authLoading());
      try {
        const { user: loggedInUser, tokens } = await authService.login(credentials);
        setAuthTokens(tokens);
        dispatch(authSucceeded({ user: loggedInUser, tokens }));
        toast.success(`Welcome back, ${loggedInUser.displayName}`);
        navigate(ROUTES.DASHBOARD);
      } catch (err) {
        const message = (err as { message?: string })?.message ?? "Unable to sign in";
        dispatch(authFailed(message));
        toast.error(message);
        throw err;
      }
    },
    [dispatch, navigate],
  );

  const register = useCallback(
    async (payload: RegisterPayload) => {
      dispatch(authLoading());
      try {
        const { user: newUser, tokens } = await authService.register(payload);
        setAuthTokens(tokens);
        dispatch(setPendingEmail(newUser.email));
        dispatch(authSucceeded({ user: newUser, tokens }));
        toast.success("Account created — check your email to verify");
        navigate(ROUTES.VERIFY_OTP);
      } catch (err) {
        const message =
          (err as { message?: string })?.message ?? "Unable to create account";
        dispatch(authFailed(message));
        toast.error(message);
        throw err;
      }
    },
    [dispatch, navigate],
  );

  const oauthLogin = useCallback(
    async (provider: OAuthProvider) => {
      dispatch(authLoading());
      try {
        // Kicks off a full-page redirect to the provider. The result lands
        // back on OAuthCallbackPage which finalizes the session.
        await authService.oauthLogin(provider);
      } catch (err) {
        const message = (err as { message?: string })?.message ?? "OAuth sign-in failed";
        dispatch(authFailed(message));
        toast.error(message);
      }
    },
    [dispatch],
  );

  const logout = useCallback(async () => {
    await authService.logout();
    setAuthTokens(null);
    dispatch(authLoggedOut());
    navigate(ROUTES.LOGIN);
  }, [dispatch, navigate]);

  return {
    user,
    status,
    error,
    pendingEmail,
    isAuthenticated: status === "authenticated",
    isLoading: status === "loading",
    login,
    register,
    oauthLogin,
    logout,
  };
}
