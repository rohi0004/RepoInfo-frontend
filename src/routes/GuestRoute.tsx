import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "@/store/hooks";
import { ROUTES } from "@/constants";

export function GuestRoute() {
  const { status } = useAppSelector((state) => state.auth);

  if (status === "authenticated") {
    return <Navigate to={ROUTES.DASHBOARD} replace />;
  }

  return <Outlet />;
}
