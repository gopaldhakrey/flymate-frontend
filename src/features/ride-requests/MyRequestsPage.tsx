import { Link } from "react-router-dom";
import { Plus, Plane, Clock, Users, RefreshCw } from "lucide-react";
import { useMyRideRequests } from "./hooks/useMyRideRequests";

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));

const statusStyles: Record<string, string> = {
  PENDING: "bg-amber-50 text-amber-700",
  MATCHED: "bg-blue-50 text-blue-700",
  CANCELLED: "bg-red-50 text-red-700",
  EXPIRED: "bg-slate-100 text-slate-600",
  COMPLETED: "bg-green-50 text-green-700",
};

export default function MyRequestsPage() {
  const { data: requests, isLoading, isError, refetch, isFetching } =
    useMyRideRequests();

  return (
    <div className="mx-auto max-w-6xl space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-[#527397]">
            TRAVEL ACTIVITY
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-[#17365d] sm:text-3xl">
            My Requests
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Manage your airport travel requests.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => void refetch()}
            disabled={isFetching}
            aria-label="Refresh requests"
            className="flex h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-3 text-slate-600 hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw size={17} className={isFetching ? "animate-spin" : ""} />
          </button>

          <Link
            to="/dashboard/requests/new"
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#17365d] px-4 text-sm font-semibold hover:bg-[#224b78]"
            style={{ color: "#ffffff" }}
          >
            <Plus size={17} />
            New request
          </Link>
        </div>
      </div>

      {isLoading && (
        <div className="space-y-4">
          {[1, 2].map((item) => (
            <div
              key={item}
              className="h-44 animate-pulse rounded-xl border border-slate-200 bg-white"
            />
          ))}
        </div>
      )}

      {isError && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-5">
          <p className="font-medium text-red-700">
            Unable to load your requests.
          </p>
          <button
            onClick={() => void refetch()}
            className="mt-3 text-sm font-semibold text-red-700 underline"
          >
            Try again
          </button>
        </div>
      )}

      {!isLoading && !isError && requests?.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-5 py-14 text-center">
          <Plane size={30} className="mx-auto text-slate-400" />
          <h2 className="mt-4 text-lg font-semibold text-slate-900">
            No travel requests yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
            Create a travel request to find passengers heading towards a
            nearby destination.
          </p>
          <Link
            to="/dashboard/requests/new"
            className="mt-5 inline-flex h-11 items-center gap-2 rounded-lg bg-[#17365d] px-5 text-sm font-semibold text-white hover:bg-[#224b78]"
          >
            <Plus size={17} />
            Create travel request
          </Link>
        </div>
      )}

      {!isLoading && !isError && requests && requests.length > 0 && (
        <div className="space-y-4">
          {requests.map((request) => (
            <article
              key={request.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Airport · {request.airportCode}
                  </p>
                  <h2 className="mt-2 text-lg font-semibold text-slate-900">
                    {request.destinationAddress}
                  </h2>
                </div>

                <span
                  className={`w-fit rounded-md px-3 py-1.5 text-xs font-semibold ${
                    statusStyles[request.status] ??
                    "bg-slate-100 text-slate-700"
                  }`}
                >
                  {request.status.replaceAll("_", " ")}
                </span>
              </div>

              <div className="mt-5 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
                <div className="flex items-center gap-3">
                  <Clock size={19} className="text-[#527397]" />
                  <div>
                    <p className="text-xs text-slate-400">Departure</p>
                    <p className="mt-1 text-sm font-medium text-slate-700">
                      {formatDate(request.desiredDepartureTime)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Users size={19} className="text-[#527397]" />
                  <div>
                    <p className="text-xs text-slate-400">Seats required</p>
                    <p className="mt-1 text-sm font-medium text-slate-700">
                      {request.seatsNeeded}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
