import { api } from "../../../lib/api/axios";
import type { Ride } from "../types/ride.types";

export const rideApi = {
  getMyRides: async (): Promise<Ride[]> => {
    const response = await api.get<Ride[]>("/rides/my-rides");
    return response.data;
  },

  getById: async (rideId: string): Promise<Ride> => {
    const response = await api.get<Ride>(`/rides/${rideId}`);
    return response.data;
  },

  confirmDeparture: async (rideId: string): Promise<void> => {
    await api.post(`/rides/${rideId}/departure-confirmation`);
  },
};
