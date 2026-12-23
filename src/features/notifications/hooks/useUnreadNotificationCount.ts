import { useQuery } from "@tanstack/react-query";
import { notificationApi } from "../api/notificationApi";

export const useUnreadNotificationCount = () =>
  useQuery({
    queryKey: ["notification-unread-count"],
    queryFn: notificationApi.getUnreadCount,
    staleTime: 5 * 1000,
    retry: 1,
  });
