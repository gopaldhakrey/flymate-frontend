import { useQuery } from "@tanstack/react-query";
import { rideRequestApi } from "../api/rideRequestApi";

export const useMyRideRequests = () => {
  return useQuery({
    queryKey: ["ride-requests"],
    queryFn: rideRequestApi.getAll,
    staleTime: 30 * 1000,
  });
};
