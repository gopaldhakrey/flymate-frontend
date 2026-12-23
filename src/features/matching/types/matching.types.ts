export interface MatchSuggestion {
  requestId: string;
  airportId: string;
  airportCode: string;
  destinationAddress: string;
  longitude: number;
  latitude: number;
  desiredDepartureTime: string;
  seatsNeeded: number;
  roadDistanceKm: number;
  estimatedDurationMinutes: number;
}

export interface GroupProposalMember {
  userId: string;
  fullName: string;
  seatsNeeded: number;
  response: string;
}

export interface GroupProposal {
  id: string;
  airportCode: string;
  destinationAddress: string;
  departureTime: string;
  status: string;
  members: GroupProposalMember[];
  rideId: string | null;
}
