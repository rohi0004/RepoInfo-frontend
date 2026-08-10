import { http } from "@/api/http";
import { ENDPOINTS } from "@/api/endpoints";
import type { PricingPlan } from "@/types";

interface SubscriptionResponse {
  plan: PricingPlan;
  status: "trialing" | "active" | "past_due" | "canceled" | "incomplete" | "incomplete_expired";
  renewsAt: string | null;
  currentPeriodEnd: string | null;
  cancelAtPeriodEnd: boolean;
}

interface SubscriptionSummary {
  plan: PricingPlan;
  renewsAt: string;
  status: "active" | "past_due" | "canceled";
}

function mapStatus(
  status: SubscriptionResponse["status"],
): SubscriptionSummary["status"] {
  if (status === "past_due" || status === "canceled") return status;
  return "active";
}

export const billingService = {
  async getPlans(): Promise<PricingPlan[]> {
    return http.get<PricingPlan[]>(ENDPOINTS.BILLING.PLANS);
  },

  async getSubscription(): Promise<SubscriptionSummary> {
    const sub = await http.get<SubscriptionResponse>(ENDPOINTS.BILLING.SUBSCRIPTION);
    return {
      plan: sub.plan,
      renewsAt: sub.renewsAt ?? sub.currentPeriodEnd ?? "",
      status: mapStatus(sub.status),
    };
  },

  async changePlan(planId: string): Promise<{ message: string }> {
    await http.post<SubscriptionResponse, { planId: string }>(
      ENDPOINTS.BILLING.SUBSCRIPTION,
      { planId },
    );
    return { message: "Subscription updated successfully" };
  },

  async cancelSubscription(): Promise<{ message: string }> {
    await http.delete<SubscriptionResponse>(ENDPOINTS.BILLING.SUBSCRIPTION);
    return {
      message: "Your subscription will be canceled at the end of the billing period",
    };
  },
};
