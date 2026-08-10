export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface ApiError {
  success: false;
  message: string;
  code: string;
  errors?: Record<string, string[]>;
  statusCode: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  hasNextPage: boolean;
}

export interface PaginationParams {
  page?: number;
  pageSize?: number;
}

export type Theme = "dark" | "light" | "system";

export type NotificationCategory =
  "repository" | "chat" | "billing" | "security" | "system";

export interface AppNotification {
  id: string;
  category: NotificationCategory;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  actionUrl?: string;
}

export interface NotificationState {
  items: AppNotification[];
  unreadCount: number;
}

export interface SettingsState {
  theme: Theme;
  editorFontSize: number;
  denseMode: boolean;
  codeFont: string;
  emailNotifications: boolean;
  pushNotifications: boolean;
  weeklyDigest: boolean;
  language: string;
}

export interface UiState {
  sidebarCollapsed: boolean;
  rightPanelCollapsed: boolean;
  commandPaletteOpen: boolean;
  activeModal: string | null;
  chatPanelWidth: number;
}

export interface PlanFeature {
  label: string;
  included: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  billingPeriod: "monthly" | "yearly";
  description: string;
  features: PlanFeature[];
  highlighted: boolean;
  ctaLabel: string;
}
