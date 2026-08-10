import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAppSelector } from "@/store/hooks";
import { ROUTES } from "@/constants";
import { FullPageLoader } from "@/components/loading/FullPageLoader";

export function ProtectedRoute() {
  const { status } = useAppSelector((state) => state.auth);
  const location = useLocation();

  if (status === "loading") {
    return <FullPageLoader />;
  }

  if (status !== "authenticated") {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  return <Outlet />;
}
