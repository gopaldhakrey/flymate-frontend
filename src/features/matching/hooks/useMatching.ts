import { useQuery } from "@tanstack/react-query";
import { matchingApi } from "../api/matchingApi";

export const useMatching = (requestId: string) =>
  useQuery({
    queryKey: ["matching", requestId],
    queryFn: () => matchingApi.getMatches(requestId),
    enabled: Boolean(requestId),
    staleTime: 30 * 1000,
    retry: 1,
  });
