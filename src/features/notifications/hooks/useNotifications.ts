import { useQuery } from "@tanstack/react-query";
import { notificationApi } from "../api/notificationApi";

export const useNotifications = () =>
  useQuery({
    queryKey: ["notifications"],
    queryFn: notificationApi.getAll,
    staleTime: 5 * 1000,
    retry: 1,
  });
