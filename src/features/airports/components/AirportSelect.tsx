import { useAirports } from "../hooks/useAirports";

interface AirportSelectProps {
  value: string;
  onChange: (airportId: string) => void;
  error?: string;
}

export default function AirportSelect({
  value,
  onChange,
  error,
}: AirportSelectProps) {
  const { data: airports, isLoading, isError } = useAirports();

  return (
    <div>
      <label
        htmlFor="airport"
        className="mb-2 block text-sm font-medium text-slate-700"
      >
        Departure airport
      </label>

      <select
        id="airport"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={isLoading || isError}
        className="h-12 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none transition focus:border-[#315f91] focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50"
      >
        <option value="">
          {isLoading
            ? "Loading airports..."
            : isError
              ? "Unable to load airports"
              : "Select an airport"}
        </option>

        {airports?.map((airport) => (
          <option key={airport.id} value={airport.id}>
            {airport.name} ({airport.code}) — {airport.city}
          </option>
        ))}
      </select>

      {error && (
        <p className="mt-1.5 text-xs text-red-600">{error}</p>
      )}

      {isError && (
        <p className="mt-1.5 text-xs text-red-600">
          Could not fetch airports. Please try again.
        </p>
      )}
    </div>
  );
}
