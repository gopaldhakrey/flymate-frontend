import { useQuery } from "@tanstack/react-query";
import { groupProposalApi } from "../api/groupProposalApi";

export const useGroupProposals = () =>
  useQuery({
    queryKey: ["group-proposals"],
    queryFn: groupProposalApi.getMyProposals,
    staleTime: 15 * 1000,
    retry: 1,
  });
