import { api } from "../../../lib/api/axios";
import type {
  MatchSuggestion,
  GroupProposal,
} from "../types/matching.types";

export const matchingApi = {
  getMatches: async (requestId: string): Promise<MatchSuggestion[]> => {
    const response = await api.get<MatchSuggestion[]>(
      `/matching/${requestId}`
    );
    return response.data;
  },

  createAutomaticGroup: async (
    requestId: string
  ): Promise<GroupProposal> => {
    const response = await api.post<GroupProposal>(
      `/matching/${requestId}/auto-group`
    );
    return response.data;
  },
};
