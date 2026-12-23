import { api } from "../../../lib/api/axios";
import type { Airport } from "../types/airport.types";

export const airportApi = {
  getAll: async (): Promise<Airport[]> => {
    const response = await api.get<Airport[]>("/airports");
    return response.data;
  },
};
