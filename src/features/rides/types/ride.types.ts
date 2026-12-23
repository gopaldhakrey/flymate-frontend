export interface RideMember {
  userId: string;
  fullName: string;
  seatsReserved: number;
  status: string;
  departureConfirmed: boolean;
  departureConfirmedAt: string | null;
}

export interface Ride {
  id: string;
  airportId: string;
  airportCode: string;
  destinationAddress: string;
  longitude: number;
  latitude: number;
  departureTime: string;
  availableSeats: number;
  status: "MATCHED" | "IN_PROGRESS" | "COMPLETED";
  members: RideMember[];
}

export interface DepartureConfirmationResponse {
  message: string;
}
