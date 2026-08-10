import { useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { authService } from "@/services";
import { setAuthTokens } from "@/api/client";
import { useAppDispatch } from "@/store/hooks";
import { authFailed, authLoading, authSucceeded } from "@/store/slices/authSlice";
import { ROUTES } from "@/constants";
import { PageLoader } from "@/components/loading/PageLoader";

/**
 * Handles the redirect back from the backend's OAuth callback. The backend
 * appends `accessToken`, `refreshToken`, and `expiresAt` to the query string
 * after a successful provider exchange; we persist the tokens, hydrate the
 * user via /auth/me, and route into the dashboard.
 */
export default function OAuthCallbackPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;

    const accessToken = params.get("accessToken");
    const refreshToken = params.get("refreshToken");
    const expiresAt = Number(params.get("expiresAt") ?? "0");
    const error = params.get("error");

    if (error) {
      dispatch(authFailed(error));
      toast.error(error);
      navigate(ROUTES.LOGIN, { replace: true });
      return;
    }

    if (!accessToken || !refreshToken) {
      dispatch(authFailed("OAuth response was incomplete"));
      toast.error("OAuth response was incomplete");
      navigate(ROUTES.LOGIN, { replace: true });
      return;
    }

    dispatch(authLoading());
    const tokens = {
      accessToken,
      refreshToken,
      expiresAt: expiresAt || Date.now() + 60 * 60 * 1000,
    };
    setAuthTokens(tokens);

    authService
      .me()
      .then((user) => {
        dispatch(authSucceeded({ user, tokens }));
        toast.success(`Welcome, ${user.displayName}`);
        navigate(ROUTES.DASHBOARD, { replace: true });
      })
      .catch((err: { message?: string }) => {
        setAuthTokens(null);
        const message = err?.message ?? "Failed to complete sign-in";
        dispatch(authFailed(message));
        toast.error(message);
        navigate(ROUTES.LOGIN, { replace: true });
      });
  }, [dispatch, navigate, params]);

  return <PageLoader />;
}
