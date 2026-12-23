import { useMutation, useQueryClient } from "@tanstack/react-query";

import { rideRequestApi } from "../api/rideRequestApi";
import type { CreateRideRequestPayload } from "../types/ride-request.types";

export const useCreateRideRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateRideRequestPayload) =>
      rideRequestApi.create(payload),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["ride-requests"],
      });
    },
  });
};
