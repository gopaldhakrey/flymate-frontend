import { api } from "../../../lib/api/axios";
import type { LocationSuggestion } from "../types/location.types";

export const locationApi = {
  autocomplete: async (
    query: string,
    airportId: string
  ): Promise<LocationSuggestion[]> => {
    const response = await api.get<LocationSuggestion[]>(
      "/locations/autocomplete",
      {
        params: {
          query,
          airportId,
        },
      }
    );

    return response.data;
  },
};
