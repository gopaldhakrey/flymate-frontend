import { useQuery } from "@tanstack/react-query";
import { airportApi } from "../api/airportApi";

export const useAirports = () => {
  return useQuery({
    queryKey: ["airports"],
    queryFn: airportApi.getAll,
    staleTime: 5 * 60 * 1000,
  });
};
