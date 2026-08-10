import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { notificationService } from "@/services";
import { useAppDispatch } from "@/store/hooks";
import {
  allNotificationsMarkedRead,
  notificationMarkedRead,
  notificationsReceived,
} from "@/store/slices/notificationSlice";
import { QUERY_KEYS } from "@/constants";

export function useNotifications() {
  const dispatch = useAppDispatch();
  const query = useQuery({
    queryKey: [QUERY_KEYS.NOTIFICATIONS],
    queryFn: () => notificationService.list(),
  });

  useEffect(() => {
    if (query.data) dispatch(notificationsReceived(query.data));
  }, [query.data, dispatch]);

  return query;
}

export function useMarkNotificationRead() {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => notificationService.markAsRead(id),
    onSuccess: (_, id) => {
      dispatch(notificationMarkedRead(id));
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.NOTIFICATIONS] });
    },
  });
}

export function useMarkAllNotificationsRead() {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => notificationService.markAllAsRead(),
    onSuccess: () => {
      dispatch(allNotificationsMarkedRead());
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.NOTIFICATIONS] });
    },
  });
}
