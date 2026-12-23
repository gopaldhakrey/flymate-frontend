import { api } from "../../../lib/api/axios";
import type { ChatMessage } from "../hooks/useRideChat";

export interface ChatHistoryParams {
  page?: number;
  size?: number;
}

export const chatApi = {
  getHistory: async (
    rideId: string,
    params: ChatHistoryParams = {}
  ): Promise<ChatMessage[]> => {
    const response = await api.get<ChatMessage[]>(
      `/rides/${rideId}/chat`,
      {
        params: {
          page: params.page ?? 0,
          size: params.size ?? 50,
        },
      }
    );

    return response.data;
  },
};
