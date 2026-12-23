import { useQuery } from "@tanstack/react-query";
import { locationApi } from "../api/locationApi";

export const useLocationAutocomplete = (
  query: string,
  airportId: string
) => {
  return useQuery({
    queryKey: ["location-autocomplete", airportId, query.trim()],
    queryFn: () => locationApi.autocomplete(query.trim(), airportId),
    enabled: query.trim().length >= 3 && Boolean(airportId),
    staleTime: 60 * 1000,
    retry: 1,
  });
};
