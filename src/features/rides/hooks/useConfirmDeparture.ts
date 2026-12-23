import { useMutation, useQueryClient } from "@tanstack/react-query";
import { rideApi } from "../api/rideApi";

export const useConfirmDeparture = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (rideId: string) => rideApi.confirmDeparture(rideId),

    onSuccess: async (_, rideId) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["my-rides"] }),
        queryClient.invalidateQueries({ queryKey: ["my-ride", rideId] }),
      ]);
    },
  });
};
