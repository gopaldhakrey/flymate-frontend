import type { LocationSuggestion } from "./location.types";

export interface CreateRideRequestPayload {
  airportId: string;
  destinationAddress: string;
  longitude: number;
  latitude: number;
  desiredDepartureTime: string;
  seatsNeeded: number;
}

export interface RideRequest {
  id: string;
  airportId: string;
  airportCode: string;
  destinationAddress: string;
  longitude: number;
  latitude: number;
  desiredDepartureTime: string;
  seatsNeeded: number;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface SelectedDestination extends LocationSuggestion {}
