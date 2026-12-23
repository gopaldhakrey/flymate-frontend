import { useEffect, useState } from "react";
import { MapPin, LoaderCircle } from "lucide-react";

import { useLocationAutocomplete } from "../hooks/useLocationAutocomplete";
import type { LocationSuggestion } from "../types/location.types";

interface DestinationAutocompleteProps {
  airportId: string;
  value: LocationSuggestion | null;
  onChange: (location: LocationSuggestion | null) => void;
  error?: string;
}

export default function DestinationAutocomplete({
  airportId,
  value,
  onChange,
  error,
}: DestinationAutocompleteProps) {
  const [query, setQuery] = useState(value?.address ?? "");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (value) {
      setQuery(value.address);
    } else {
      setQuery("");
    }
  }, [value]);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, 400);

    return () => window.clearTimeout(timeout);
  }, [query]);

  const {
    data: suggestions = [],
    isFetching,
    isError,
  } = useLocationAutocomplete(debouncedQuery, airportId);

  const handleInputChange = (nextValue: string) => {
    setQuery(nextValue);
    setIsOpen(true);

    if (value) {
      onChange(null);
    }
  };

  const handleSelect = (location: LocationSuggestion) => {
    setQuery(location.address);
    onChange(location);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <label
        htmlFor="destination"
        className="mb-2 block text-sm font-medium text-slate-700"
      >
        Destination locality
      </label>

      <div className="relative">
        <MapPin
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          id="destination"
          type="text"
          autoComplete="off"
          value={query}
          onChange={(event) => handleInputChange(event.target.value)}
          onFocus={() => setIsOpen(true)}
          onBlur={() => {
            window.setTimeout(() => setIsOpen(false), 150);
          }}
          placeholder="Search locality, area or sector"
          className="h-12 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-10 text-sm outline-none transition focus:border-[#315f91] focus:ring-2 focus:ring-blue-100"
        />

        {isFetching && (
          <LoaderCircle
            size={18}
            className="absolute right-3 top-1/2 -translate-y-1/2 animate-spin text-slate-400"
          />
        )}
      </div>

      {isOpen && debouncedQuery.length >= 3 && (
        <div className="absolute z-30 mt-2 max-h-64 w-full overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-lg">
          {isFetching && (
            <p className="px-4 py-3 text-sm text-slate-500">
              Searching locations...
            </p>
          )}

          {!isFetching && isError && (
            <p className="px-4 py-3 text-sm text-red-600">
              Unable to search locations. Please try again.
            </p>
          )}

          {!isFetching && !isError && suggestions.length === 0 && (
            <p className="px-4 py-3 text-sm text-slate-500">
              No locations found near this airport.
            </p>
          )}

          {!isFetching &&
            !isError &&
            suggestions.map((location, index) => (
              <button
                key={`${location.latitude}-${location.longitude}-${index}`}
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => handleSelect(location)}
                className="flex w-full items-start gap-3 border-b border-slate-100 px-4 py-3 text-left last:border-0 hover:bg-slate-50"
              >
                <MapPin
                  size={17}
                  className="mt-0.5 shrink-0 text-[#315f91]"
                />

                <span>
                  <span className="block text-sm font-medium text-slate-800">
                    {location.name}
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-slate-500">
                    {location.address}
                  </span>
                </span>
              </button>
            ))}
        </div>
      )}

      {error && (
        <p className="mt-1.5 text-xs text-red-600">{error}</p>
      )}

      <p className="mt-1.5 text-xs text-slate-500">
        Select a suggested locality to confirm its location.
      </p>
    </div>
  );
}
