import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Plane, Clock, Users } from "lucide-react";

import AirportSelect from "../airports/components/AirportSelect";
import DestinationAutocomplete from "./components/DestinationAutocomplete";
import { useCreateRideRequest } from "./hooks/useCreateRideRequest";
import { createRideRequestSchema } from "./types/ride-request.schema";
import type { LocationSuggestion } from "./types/location.types";

export default function CreateRideRequestPage() {
  const navigate = useNavigate();
  const createMutation = useCreateRideRequest();

  const [airportId, setAirportId] = useState("");
  const [destination, setDestination] =
    useState<LocationSuggestion | null>(null);
  const [departureTime, setDepartureTime] = useState("");
  const [seatsNeeded, setSeatsNeeded] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleAirportChange = (id: string) => {
    setAirportId(id);
    setDestination(null);
    setErrors({});
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors({});

    const result = createRideRequestSchema.safeParse({
      airportId,
      destination,
      desiredDepartureTime: departureTime,
      seatsNeeded,
    });

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};

      result.error.issues.forEach((issue) => {
        const field = issue.path[0];
        if (field) fieldErrors[String(field)] = issue.message;
      });

      setErrors(fieldErrors);
      return;
    }

    try {
      await createMutation.mutateAsync({
        airportId: result.data.airportId,
        destinationAddress: result.data.destination.address,
        latitude: result.data.destination.latitude,
        longitude: result.data.destination.longitude,
        desiredDepartureTime: new Date(
          result.data.desiredDepartureTime
        ).toISOString(),
        seatsNeeded: result.data.seatsNeeded,
      });

      navigate("/dashboard/requests", { replace: true });
    } catch {
      // Mutation error is displayed below the form.
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-[#17365d]"
      >
        <ArrowLeft size={17} />
        Back to overview
      </Link>

      <div className="mb-7 mt-5">
        <p className="text-sm font-medium text-[#527397]">
          TRAVEL COORDINATION
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-[#17365d] sm:text-3xl">
          Create a travel request
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          Share your journey details to find passengers travelling towards a
          nearby destination.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
      >
        <section>
          <div className="mb-4 flex items-center gap-2">
            <Plane size={19} className="text-[#315f91]" />
            <h2 className="font-semibold text-slate-900">
              Journey details
            </h2>
          </div>

          <div className="space-y-5">
            <AirportSelect
              value={airportId}
              onChange={handleAirportChange}
              error={errors.airportId}
            />

            <DestinationAutocomplete
              airportId={airportId}
              value={destination}
              onChange={setDestination}
              error={errors.destination}
            />
          </div>
        </section>

        <div className="border-t border-slate-100" />

        <section>
          <div className="mb-4 flex items-center gap-2">
            <Clock size={19} className="text-[#315f91]" />
            <h2 className="font-semibold text-slate-900">
              Departure schedule
            </h2>
          </div>

          <label
            htmlFor="departureTime"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Desired departure date and time
          </label>

          <input
            id="departureTime"
            type="datetime-local"
            min={new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
              .toISOString()
              .slice(0, 16)}
            value={departureTime}
            onChange={(event) => setDepartureTime(event.target.value)}
            className="h-12 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-[#315f91] focus:ring-2 focus:ring-blue-100"
          />

          {errors.desiredDepartureTime && (
            <p className="mt-1.5 text-xs text-red-600">
              {errors.desiredDepartureTime}
            </p>
          )}
        </section>

        <div className="border-t border-slate-100" />

        <section>
          <div className="mb-4 flex items-center gap-2">
            <Users size={19} className="text-[#315f91]" />
            <h2 className="font-semibold text-slate-900">
              Group requirements
            </h2>
          </div>

          <label
            htmlFor="seatsNeeded"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Seats required
          </label>

          <select
            id="seatsNeeded"
            value={seatsNeeded}
            onChange={(event) => setSeatsNeeded(Number(event.target.value))}
            className="h-12 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-[#315f91] focus:ring-2 focus:ring-blue-100"
          >
            {Array.from({ length: 8 }, (_, index) => index + 1).map(
              (seats) => (
                <option key={seats} value={seats}>
                  {seats} {seats === 1 ? "seat" : "seats"}
                </option>
              )
            )}
          </select>
        </section>

        {createMutation.isError && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            Unable to create your travel request. Please try again.
          </div>
        )}

        <div className="border-t border-slate-100 pt-5">
          <button
            type="submit"
            disabled={createMutation.isPending}
            className="flex h-12 w-full items-center justify-center rounded-lg bg-[#17365d] px-5 text-sm font-semibold !text-white transition hover:bg-[#224b78] disabled:cursor-not-allowed disabled:opacity-60" style={{ color: "#ffffff" }}
          >
            {createMutation.isPending
              ? "Creating request..."
              : "Create travel request"}
          </button>

          <p className="mt-3 text-center text-xs text-slate-500">
            Your request will be used to find compatible passengers.
          </p>
        </div>
      </form>
    </div>
  );
}
