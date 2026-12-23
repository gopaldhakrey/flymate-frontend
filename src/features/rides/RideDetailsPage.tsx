import RideGroupChat from "../chat/components/RideGroupChat";
import { Link, useParams } from "react-router-dom";
import { useRideDetails } from "./hooks/useRideDetails";
import RideStatusBadge from "./components/RideStatusBadge";

export default function RideDetailsPage() {
  const { rideId } = useParams<{ rideId: string }>();
  const { data: ride, isLoading, isError, refetch } = useRideDetails(rideId ?? "");

  if (isLoading) {
    return (
      <div className="mx-auto max-w-5xl space-y-4">
        <div className="h-8 w-48 animate-pulse rounded bg-slate-200" />
        <div className="h-64 animate-pulse rounded-xl bg-slate-100" />
      </div>
    );
  }

  if (isError || !ride) {
    return (
      <div className="mx-auto max-w-5xl rounded-xl border border-red-200 bg-red-50 p-6">
        <p className="font-medium text-red-700">Unable to load ride details.</p>
        <button
          onClick={() => void refetch()}
          className="mt-3 text-sm font-semibold text-red-700 underline"
        >
          Try again
        </button>
        <Link
          to="/dashboard/rides"
          className="mt-4 block text-sm font-medium text-[#17365d] hover:underline"
        >
          Back to My Rides
        </Link>
      </div>
    );
  }

  const totalMembers = ride.members.length;
  const departedMembers = ride.members.filter(
    (member) => member.departureConfirmed
  ).length;

  const progress =
    totalMembers > 0 ? (departedMembers / totalMembers) * 100 : 0;

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <Link
          to="/dashboard/rides"
          className="text-sm font-medium text-[#17365d] hover:underline"
        >
          ← Back to My Rides
        </Link>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Ride Details</h1>
            <p className="mt-1 text-sm text-slate-500">
              Your confirmed airport travel group.
            </p>
          </div>
          <RideStatusBadge status={ride.status} />
        </div>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-lg font-bold text-slate-900">Journey Information</h2>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <p className="text-xs text-slate-500">Airport</p>
            <p className="mt-1 font-semibold text-slate-800">{ride.airportCode}</p>
          </div>

          <div>
            <p className="text-xs text-slate-500">Destination</p>
            <p className="mt-1 font-semibold text-slate-800">
              {ride.destinationAddress}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">Scheduled Departure</p>
            <p className="mt-1 font-semibold text-slate-800">
              {new Date(ride.departureTime).toLocaleString()}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">Remaining Seats</p>
            <p className="mt-1 font-semibold text-slate-800">
              {ride.availableSeats}
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-slate-900">
            Group Members ({totalMembers})
          </h2>
          <span className="text-sm font-semibold text-slate-600">
            {departedMembers} / {totalMembers} departed
          </span>
        </div>

        <div
          className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-100"
          role="progressbar"
          aria-label="Group departure progress"
          aria-valuemin={0}
          aria-valuemax={totalMembers}
          aria-valuenow={departedMembers}
        >
          <div
            className="h-full rounded-full bg-green-600 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-5 divide-y divide-slate-100">
          {ride.members.map((member) => (
            <div
              key={member.userId}
              className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
            >
              <div>
                <p className="font-medium text-slate-800">{member.fullName}</p>
                <p className="mt-1 text-xs text-slate-500">
                  {member.seatsReserved} seat(s)
                </p>
              </div>

              <div className="text-right">
                <p className="text-xs font-semibold text-slate-600">
                  {member.status}
                </p>
                <span
                  className={`mt-1 inline-block rounded-md px-2 py-1 text-xs font-semibold ${
                    member.departureConfirmed
                      ? "bg-green-50 text-green-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {member.departureConfirmed ? "DEPARTED" : "PENDING"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <RideGroupChat rideId={ride.id} isRideCompleted={ride.status === "COMPLETED"} />
    </div>
  );
}
