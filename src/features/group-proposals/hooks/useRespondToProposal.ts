import { useMutation, useQueryClient } from "@tanstack/react-query";
import { groupProposalApi } from "../api/groupProposalApi";

interface RespondToProposalInput {
  proposalId: string;
  response: "ACCEPTED" | "REJECTED";
}

export const useRespondToProposal = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ proposalId, response }: RespondToProposalInput) =>
      groupProposalApi.respond(proposalId, response),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["group-proposals"],
      });
      queryClient.invalidateQueries({
        queryKey: ["ride-requests"],
      });
      queryClient.invalidateQueries({
        queryKey: ["my-rides"],
      });
    },
  });
};
