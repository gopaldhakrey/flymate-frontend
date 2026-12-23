import { api } from "../../../lib/api/axios";
import type { GroupProposal } from "../../matching/types/matching.types";

export const groupProposalApi = {
  getMyProposals: async (): Promise<GroupProposal[]> => {
    const response = await api.get<GroupProposal[]>(
      "/group-proposals/my-proposals"
    );
    return response.data;
  },

  respond: async (
    proposalId: string,
    response: "ACCEPTED" | "REJECTED"
  ): Promise<GroupProposal> => {
    const result = await api.post<GroupProposal>(
      `/group-proposals/${proposalId}/respond`,
      { response }
    );
    return result.data;
  },
};
