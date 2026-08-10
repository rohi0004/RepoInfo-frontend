import { Link } from "react-router-dom";
import { Check, Minus } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { PageLoader } from "@/components/loading/PageLoader";
import { usePricingPlans } from "@/hooks/queries";
import { useAppSelector } from "@/store/hooks";
import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/constants";

export default function PricingPage() {
  const { data: plans, isLoading } = usePricingPlans();
  const isAuthenticated = useAppSelector(
    (state) => state.auth.status === "authenticated",
  );

  return (
    <div className="min-h-screen bg-bg">
      <header className="sticky top-0 z-30 border-b border-border bg-bg/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <Logo />
          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <Link to={ROUTES.DASHBOARD}>
                <Button size="sm">Go to dashboard</Button>
              </Link>
            ) : (
              <>
                <Link to={ROUTES.LOGIN}>
                  <Button variant="ghost" size="sm">
                    Sign in
                  </Button>
                </Link>
                <Link to={ROUTES.REGISTER}>
                  <Button size="sm">Get started</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="text-center">
          <h1 className="text-3xl font-semibold text-text-primary">
            Simple, transparent pricing
          </h1>
          <p className="mt-2 text-sm text-text-secondary">
            Choose the plan that fits how you and your team analyze code.
          </p>
        </div>

        {isLoading ? (
          <PageLoader />
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {plans?.map((plan) => (
              <Card
                key={plan.id}
                className={cn(
                  "flex flex-col",
                  plan.highlighted && "border-accent shadow-elevated ring-1 ring-accent",
                )}
              >
                <CardContent className="flex flex-1 flex-col p-6">
                  {plan.highlighted && (
                    <span className="mb-3 inline-flex w-fit rounded-full bg-accent-muted px-2 py-0.5 text-xxs font-medium text-accent">
                      Most popular
                    </span>
                  )}
                  <h3 className="text-base font-semibold text-text-primary">
                    {plan.name}
                  </h3>
                  <p className="mt-1 text-sm text-text-secondary">{plan.description}</p>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-3xl font-semibold text-text-primary">
                      {plan.price === 0 && plan.id === "plan_enterprise"
                        ? "Custom"
                        : formatCurrency(plan.price)}
                    </span>
                    {!(plan.price === 0 && plan.id === "plan_enterprise") && (
                      <span className="text-sm text-text-tertiary">/mo</span>
                    )}
                  </div>
                  <ul className="mt-6 flex-1 space-y-2.5">
                    {plan.features.map((feature) => (
                      <li key={feature.label} className="flex items-start gap-2 text-sm">
                        {feature.included ? (
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                        ) : (
                          <Minus className="mt-0.5 h-4 w-4 shrink-0 text-text-tertiary" />
                        )}
                        <span
                          className={
                            feature.included
                              ? "text-text-secondary"
                              : "text-text-tertiary"
                          }
                        >
                          {feature.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={isAuthenticated ? ROUTES.SUBSCRIPTION : ROUTES.REGISTER}
                    className="mt-6"
                  >
                    <Button
                      variant={plan.highlighted ? "primary" : "outline"}
                      className="w-full"
                    >
                      {plan.ctaLabel}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
