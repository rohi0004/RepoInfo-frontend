import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { billingService } from "@/services";

export function usePricingPlans() {
  return useQuery({
    queryKey: ["billing", "plans"],
    queryFn: () => billingService.getPlans(),
    staleTime: Infinity,
  });
}

export function useSubscription() {
  return useQuery({
    queryKey: ["billing", "subscription"],
    queryFn: () => billingService.getSubscription(),
  });
}

export function useChangePlan() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (planId: string) => billingService.changePlan(planId),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["billing", "subscription"] }),
  });
}

export function useCancelSubscription() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => billingService.cancelSubscription(),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["billing", "subscription"] }),
  });
}
