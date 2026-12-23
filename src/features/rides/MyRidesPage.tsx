import { Link } from "react-router-dom";
import { useAuth } from "../auth/context/AuthContext";
import { useMyRides } from "./hooks/useMyRides";
import { useConfirmDeparture } from "./hooks/useConfirmDeparture";
import RideStatusBadge from "./components/RideStatusBadge";

export default function MyRidesPage() {
  const { data: rides, isLoading, isError, refetch } = useMyRides();
  const confirmDeparture = useConfirmDeparture();
  const { user } = useAuth();

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-48 animate-pulse rounded bg-slate-200" />
        {[1, 2].map((item) => (
          <div key={item} className="h-48 animate-pulse rounded-xl bg-slate-100" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6">
        <p className="font-medium text-red-700">Unable to load your rides.</p>
        <button onClick={() => void refetch()} className="mt-3 text-sm font-semibold text-red-700 underline">
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">My Rides</h1>
        <p className="mt-1 text-sm text-slate-500">
          View your confirmed travel groups and departure status.
        </p>
      </div>

      {!rides?.length ? (
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-14 text-center">
          <h2 className="font-semibold text-slate-800">No rides yet</h2>
          <p className="mt-2 text-sm text-slate-500">
            Your confirmed group rides will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {rides.map((ride) => {
            const totalMembers = ride.members.length;
            const departedMembers = ride.members.filter(
              (member) => member.departureConfirmed
            ).length;
            const departureProgress =
              totalMembers > 0
                ? (departedMembers / totalMembers) * 100
                : 0;

            const currentMember = ride.members.find(
              (member) => member.userId === user?.id
            );

            const canConfirmDeparture =
              ride.status !== "COMPLETED" &&
              currentMember?.status === "CONFIRMED" &&
              !currentMember.departureConfirmed;

            return (
              <article key={ride.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Airport
                    </p>
                    <h2 className="mt-1 text-lg font-bold text-slate-900">
                      {ride.airportCode}
                    </h2>
                  </div>
                  <RideStatusBadge status={ride.status} />
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-slate-500">Destination</p>
                    <p className="mt-1 font-medium text-slate-800">
                      {ride.destinationAddress}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Scheduled departure</p>
                    <p className="mt-1 font-medium text-slate-800">
                      {new Date(ride.departureTime).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-sm font-semibold text-slate-800">
                      Group departure progress
                    </h3>
                    <span className="text-sm font-semibold text-slate-700">
                      {departedMembers} / {totalMembers}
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
                      style={{ width: `${departureProgress}%` }}
                    />
                  </div>

                  <p className="mt-2 text-xs text-slate-500">
                    {departedMembers} of {totalMembers} passengers have confirmed departure.
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <h3 className="text-sm font-semibold text-slate-800">
                    Group members ({ride.members.length})
                  </h3>
                  <div className="mt-3 space-y-3">
                    {ride.members.map((member) => (
                      <div key={member.userId} className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="text-sm font-medium text-slate-800">
                            {member.fullName}
                          </p>
                          <p className="text-xs text-slate-500">
                            {member.seatsReserved} seat(s)
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className="text-xs font-semibold text-slate-600">
                            {member.status}
                          </span>

                          {member.departureConfirmed ? (
                            <span className="rounded-md bg-green-50 px-2 py-1 text-xs font-semibold text-green-700">
                              DEPARTED
                            </span>
                          ) : (
                            <span className="rounded-md bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700">
                              PENDING
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-xs text-slate-500">
                    Remaining seats: {ride.availableSeats}
                  </p>

                  <Link
                    to={`/dashboard/rides/${ride.id}`}
                    className="mt-4 inline-flex items-center justify-center rounded-lg border border-[#17365d] px-5 py-2.5 text-sm font-semibold text-[#17365d] transition hover:bg-slate-50"
                  >
                    View Details & Chat
                  </Link>

                  {canConfirmDeparture && (
                    <button
                      onClick={() => confirmDeparture.mutate(ride.id)}
                      disabled={confirmDeparture.isPending}
                      className="mt-4 rounded-lg bg-[#17365d] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#244a78] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {confirmDeparture.isPending
                        ? "Confirming..."
                        : "Confirm Departure"}
                    </button>
                  )}

                  {currentMember?.departureConfirmed && (
                    <p className="mt-4 text-sm font-semibold text-green-700">
                      Departure Confirmed
                      {currentMember.departureConfirmedAt && (
                        <span className="mt-1 block text-xs font-normal text-slate-500">
                          {new Date(currentMember.departureConfirmedAt).toLocaleString()}
                        </span>
                      )}
                    </p>
                  )}

                  {confirmDeparture.isError && (
                    <p className="mt-2 text-sm text-red-600">
                      Unable to confirm departure. Please try again.
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
