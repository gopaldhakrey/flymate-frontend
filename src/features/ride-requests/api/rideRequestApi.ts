import { api } from "../../../lib/api/axios";
import type {
  CreateRideRequestPayload,
  RideRequest,
} from "../types/ride-request.types";

export const rideRequestApi = {
  create: async (payload: CreateRideRequestPayload): Promise<RideRequest> => {
    const response = await api.post<RideRequest>(
      "/ride-requests",
      payload
    );
    return response.data;
  },

  getAll: async (): Promise<RideRequest[]> => {
    const response = await api.get<RideRequest[]>("/ride-requests");
    return response.data;
  },
};
