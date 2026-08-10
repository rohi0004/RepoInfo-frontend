import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { ROUTES } from "@/constants";
import { MainLayout } from "@/layouts/MainLayout";
import { AuthLayout } from "@/layouts/AuthLayout";
import { WorkspaceLayout } from "@/layouts/WorkspaceLayout";
import { ProtectedRoute } from "./ProtectedRoute";
import { GuestRoute } from "./GuestRoute";
import { PageLoader } from "@/components/loading/PageLoader";

const LandingPage = lazy(() => import("@/pages/LandingPage"));
const LoginPage = lazy(() => import("@/pages/auth/LoginPage"));
const RegisterPage = lazy(() => import("@/pages/auth/RegisterPage"));
const ForgotPasswordPage = lazy(() => import("@/pages/auth/ForgotPasswordPage"));
const ResetPasswordPage = lazy(() => import("@/pages/auth/ResetPasswordPage"));
const VerifyEmailPage = lazy(() => import("@/pages/auth/VerifyEmailPage"));
const VerifyOtpPage = lazy(() => import("@/pages/auth/VerifyOtpPage"));
const OAuthCallbackPage = lazy(() => import("@/pages/auth/OAuthCallbackPage"));

const DashboardPage = lazy(() => import("@/pages/DashboardPage"));
const SearchPage = lazy(() => import("@/pages/SearchPage"));
const ProcessingPage = lazy(() => import("@/pages/ProcessingPage"));
const RepositoryDetailsPage = lazy(() => import("@/pages/RepositoryDetailsPage"));
const ChatHistoryPage = lazy(() => import("@/pages/ChatHistoryPage"));
const SavedRepositoriesPage = lazy(() => import("@/pages/SavedRepositoriesPage"));
const FavoritesPage = lazy(() => import("@/pages/FavoritesPage"));
const AnalyticsPage = lazy(() => import("@/pages/AnalyticsPage"));
const PricingPage = lazy(() => import("@/pages/PricingPage"));
const SubscriptionPage = lazy(() => import("@/pages/SubscriptionPage"));
const NotificationsPage = lazy(() => import("@/pages/NotificationsPage"));
const ProfilePage = lazy(() => import("@/pages/ProfilePage"));
const SettingsPage = lazy(() => import("@/pages/SettingsPage"));

const WorkspaceOverviewPage = lazy(() => import("@/pages/workspace/OverviewPage"));
const WorkspaceExplorerPage = lazy(() => import("@/pages/workspace/ExplorerPage"));
const WorkspaceArchitecturePage = lazy(
  () => import("@/pages/workspace/ArchitecturePage"),
);
const WorkspaceDependenciesPage = lazy(
  () => import("@/pages/workspace/DependenciesPage"),
);
const WorkspaceSecurityPage = lazy(() => import("@/pages/workspace/SecurityPage"));
const WorkspaceMetricsPage = lazy(() => import("@/pages/workspace/MetricsPage"));

const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));
const ServerErrorPage = lazy(() => import("@/pages/ServerErrorPage"));

export function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path={ROUTES.HOME} element={<LandingPage />} />
        <Route path={ROUTES.PRICING} element={<PricingPage />} />
        <Route path={ROUTES.OAUTH_CALLBACK} element={<OAuthCallbackPage />} />

        <Route element={<GuestRoute />}>
          <Route element={<AuthLayout />}>
            <Route path={ROUTES.LOGIN} element={<LoginPage />} />
            <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
            <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPasswordPage />} />
            <Route path={ROUTES.RESET_PASSWORD} element={<ResetPasswordPage />} />
            <Route path={ROUTES.VERIFY_EMAIL} element={<VerifyEmailPage />} />
            <Route path={ROUTES.VERIFY_OTP} element={<VerifyOtpPage />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
            <Route path={ROUTES.SEARCH} element={<SearchPage />} />
            <Route path={ROUTES.REPOSITORY_DETAILS} element={<RepositoryDetailsPage />} />
            <Route path={ROUTES.CHAT_HISTORY} element={<ChatHistoryPage />} />
            <Route path={ROUTES.SAVED} element={<SavedRepositoriesPage />} />
            <Route path={ROUTES.FAVORITES} element={<FavoritesPage />} />
            <Route path={ROUTES.ANALYTICS} element={<AnalyticsPage />} />
            <Route path={ROUTES.SUBSCRIPTION} element={<SubscriptionPage />} />
            <Route path={ROUTES.NOTIFICATIONS} element={<NotificationsPage />} />
            <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
            <Route path={ROUTES.SETTINGS} element={<SettingsPage />} />
          </Route>

          <Route path={ROUTES.PROCESSING} element={<ProcessingPage />} />

          <Route path={ROUTES.WORKSPACE} element={<WorkspaceLayout />}>
            <Route index element={<WorkspaceOverviewPage />} />
            <Route path="explorer" element={<WorkspaceExplorerPage />} />
            <Route path="architecture" element={<WorkspaceArchitecturePage />} />
            <Route path="dependencies" element={<WorkspaceDependenciesPage />} />
            <Route path="security" element={<WorkspaceSecurityPage />} />
            <Route path="metrics" element={<WorkspaceMetricsPage />} />
            <Route path="chat/:conversationId" element={<WorkspaceOverviewPage />} />
            <Route path="chat" element={<WorkspaceOverviewPage />} />
          </Route>
        </Route>

        <Route path={ROUTES.SERVER_ERROR} element={<ServerErrorPage />} />
        <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
