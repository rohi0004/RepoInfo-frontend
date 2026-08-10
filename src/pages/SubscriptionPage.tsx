import { useState } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ConfirmDialog } from "@/components/feedback/ConfirmDialog";
import { PageLoader } from "@/components/loading/PageLoader";
import {
  useCancelSubscription,
  useChangePlan,
  usePricingPlans,
  useSubscription,
} from "@/hooks/queries";
import { formatCurrency, formatDate } from "@/lib/format";
import { ROUTES } from "@/constants";

export default function SubscriptionPage() {
  const { data: subscription, isLoading } = useSubscription();
  const { data: plans } = usePricingPlans();
  const changePlan = useChangePlan();
  const cancelSubscription = useCancelSubscription();
  const [isCancelOpen, setIsCancelOpen] = useState(false);

  if (isLoading || !subscription) return <PageLoader />;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeader
        title="Subscription"
        description="Manage your plan and billing details."
      />

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Current plan</CardTitle>
              <CardDescription>
                Renews on {formatDate(subscription.renewsAt)}
              </CardDescription>
            </div>
            <Badge variant={subscription.status === "active" ? "success" : "warning"}>
              {subscription.status === "active" ? "Active" : subscription.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-semibold text-text-primary">
              {subscription.plan.name}
            </span>
            <span className="text-sm text-text-secondary">
              {subscription.plan.price > 0
                ? `${formatCurrency(subscription.plan.price)}/mo`
                : "Custom pricing"}
            </span>
          </div>
          <ul className="mt-4 space-y-2">
            {subscription.plan.features
              .filter((f) => f.included)
              .map((feature) => (
                <li
                  key={feature.label}
                  className="flex items-center gap-2 text-sm text-text-secondary"
                >
                  <Check className="h-4 w-4 text-success" />
                  {feature.label}
                </li>
              ))}
          </ul>
        </CardContent>
        <CardFooter className="justify-between">
          <Button variant="danger" size="sm" onClick={() => setIsCancelOpen(true)}>
            Cancel subscription
          </Button>
          <Link to={ROUTES.PRICING}>
            <Button variant="outline" size="sm">
              View all plans
            </Button>
          </Link>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Change plan</CardTitle>
          <CardDescription>Switch to a different plan at any time.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {plans
            ?.filter((plan) => plan.id !== subscription.plan.id)
            .map((plan) => (
              <div
                key={plan.id}
                className="flex items-center justify-between rounded-md border border-border p-3"
              >
                <div>
                  <p className="text-sm font-medium text-text-primary">{plan.name}</p>
                  <p className="text-xs text-text-secondary">
                    {plan.price > 0
                      ? `${formatCurrency(plan.price)}/mo`
                      : "Custom pricing"}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  isLoading={changePlan.isPending}
                  onClick={() => changePlan.mutate(plan.id)}
                >
                  Switch
                </Button>
              </div>
            ))}
        </CardContent>
      </Card>

      <ConfirmDialog
        isOpen={isCancelOpen}
        onClose={() => setIsCancelOpen(false)}
        onConfirm={() => {
          cancelSubscription.mutate();
          setIsCancelOpen(false);
        }}
        title="Cancel your subscription?"
        description="You'll keep access until the end of your current billing period."
        confirmLabel="Cancel subscription"
        destructive
        isLoading={cancelSubscription.isPending}
      />
    </div>
  );
}
