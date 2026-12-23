import { useQuery } from "@tanstack/react-query";
import { rideApi } from "../api/rideApi";

export const useRideDetails = (rideId: string) => {
  return useQuery({
    queryKey: ["ride-details", rideId],
    queryFn: () => rideApi.getById(rideId),
    enabled: Boolean(rideId),
    staleTime: 10 * 1000,
    refetchInterval: (query) => {
      const ride = query.state.data;

      return ride?.status === "MATCHED" ||
        ride?.status === "IN_PROGRESS"
        ? 15 * 1000
        : false;
    },
    refetchIntervalInBackground: false,
    retry: 1,
  });
};
