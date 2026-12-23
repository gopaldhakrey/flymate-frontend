import { useQuery } from "@tanstack/react-query";
import { rideApi } from "../api/rideApi";

export const useMyRides = () => {
  return useQuery({
    queryKey: ["my-rides"],
    queryFn: rideApi.getMyRides,
    staleTime: 10 * 1000,
    refetchInterval: (query) => {
      const rides = query.state.data;

      const hasActiveRide = rides?.some(
        (ride) =>
          ride.status === "MATCHED" ||
          ride.status === "IN_PROGRESS"
      );

      return hasActiveRide ? 15 * 1000 : false;
    },
    refetchIntervalInBackground: false,
    retry: 1,
  });
};
