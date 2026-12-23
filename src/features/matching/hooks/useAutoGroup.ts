import { useMutation, useQueryClient } from "@tanstack/react-query";
import { matchingApi } from "../api/matchingApi";

export const useAutoGroup = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (requestId: string) =>
      matchingApi.createAutomaticGroup(requestId),

    onSuccess: (_, requestId) => {
      queryClient.invalidateQueries({
        queryKey: ["matching", requestId],
      });
      queryClient.invalidateQueries({
        queryKey: ["group-proposals"],
      });
    },
  });
};
