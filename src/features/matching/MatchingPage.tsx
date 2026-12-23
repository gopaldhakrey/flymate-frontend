import { useState } from "react";
import {
  Clock,
  MapPin,
  Plane,
  Users,
  Search,
  ArrowRight,
  Route,
  CalendarDays,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { useMyRideRequests } from "../ride-requests/hooks/useMyRideRequests";
import { useMatching } from "./hooks/useMatching";
import { useAutoGroup } from "./hooks/useAutoGroup";

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));

export default function MatchingPage() {
  const [selectedRequestId, setSelectedRequestId] = useState("");

  const {
    data: requests,
    isLoading: requestsLoading,
    isError: requestsError,
  } = useMyRideRequests();

  const selectedRequest = requests?.find(
    (request) => request.id === selectedRequestId
  );

  const {
    data: matches,
    isLoading: matchesLoading,
    isError: matchesError,
    isFetched,
    refetch,
  } = useMatching(selectedRequestId);

  const autoGroup = useAutoGroup();

  const pendingRequests =
    requests?.filter((request) => request.status === "PENDING") ?? [];

  return (
    <div className="mx-auto max-w-6xl space-y-7 pb-8">
      <header className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-[#315b8a]">
          <Plane size={14} />
          PASSENGER MATCHING
        </div>

        <h1 className="text-2xl font-semibold tracking-tight text-[#17365d] sm:text-3xl">
          Find Travel Buddies
        </h1>

        <p className="max-w-2xl text-sm leading-6 text-slate-500">
          Connect with passengers travelling from the same airport to nearby
          destinations. Find your group and coordinate your journey together.
        </p>
      </header>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf3fa] text-[#193b68]">
              <Search size={21} />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Your travel search
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Select one of your pending requests to find compatible
                passengers.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-5 p-5 sm:p-6">
          {requestsLoading && (
            <div className="h-14 animate-pulse rounded-xl bg-slate-100" />
          )}

          {requestsError && (
            <div className="flex items-center gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle size={17} />
              Unable to load your travel requests. Please refresh the page.
            </div>
          )}

          {!requestsLoading && !requestsError && pendingRequests.length === 0 && (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-400">
                <Plane size={23} />
              </div>
              <h3 className="mt-3 font-semibold text-slate-800">
                No pending travel requests
              </h3>
              <p className="mx-auto mt-1 max-w-md text-sm leading-6 text-slate-500">
                Create a travel request first. Once submitted, you can discover
                passengers travelling on a similar route.
              </p>
            </div>
          )}

          {pendingRequests.length > 0 && (
            <>
              <div className="space-y-2">
                <label
                  htmlFor="travel-request"
                  className="text-sm font-medium text-slate-700"
                >
                  Select your travel request
                </label>

                <select
                  id="travel-request"
                  value={selectedRequestId}
                  onChange={(event) => setSelectedRequestId(event.target.value)}
                  className="h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-[#315b8a] focus:ring-4 focus:ring-blue-50"
                >
                  <option value="">Choose a pending request</option>
                  {pendingRequests.map((request) => (
                    <option key={request.id} value={request.id}>
                      {request.airportCode} → {request.destinationAddress} ·{" "}
                      {formatDate(request.desiredDepartureTime)}
                    </option>
                  ))}
                </select>
              </div>

              {selectedRequest && (
                <div className="rounded-xl border border-[#dce6f1] bg-[#f7f9fc] p-4 sm:p-5">
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#527397]">
                      Your journey
                    </p>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-600">
                      Pending request
                    </span>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#315b8a]">
                        <Plane size={18} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-slate-500">Departure airport</p>
                        <p className="mt-1 font-semibold text-slate-800">
                          {selectedRequest.airportCode}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#315b8a]">
                        <MapPin size={18} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-slate-500">Destination area</p>
                        <p className="mt-1 break-words font-semibold text-slate-800">
                          {selectedRequest.destinationAddress}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#315b8a]">
                        <CalendarDays size={18} />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Departure date & time</p>
                        <p className="mt-1 font-semibold text-slate-800">
                          {formatDate(selectedRequest.desiredDepartureTime)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#315b8a]">
                        <Users size={18} />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Seats required</p>
                        <p className="mt-1 font-semibold text-slate-800">
                          {selectedRequest.seatsNeeded} passengers
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-md text-xs leading-5 text-slate-500">
                  We look for compatible requests using airport, destination
                  road distance and departure time.
                </p>

                <button
                  type="button"
                  disabled={!selectedRequestId || matchesLoading}
                  onClick={() => void refetch()}
                  className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#17365d] px-5 text-sm font-semibold text-white transition hover:bg-[#244b78] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {matchesLoading ? (
                    <Loader2 size={17} className="animate-spin" />
                  ) : (
                    <Search size={17} />
                  )}
                  {matchesLoading ? "Finding passengers..." : "Find Travel Buddies"}
                  {!matchesLoading && <ArrowRight size={16} />}
                </button>
              </div>
            </>
          )}
        </div>
      </section>

      {matchesLoading && (
        <section className="space-y-3">
          <div className="h-7 w-52 animate-pulse rounded bg-slate-200" />
          {[1, 2].map((item) => (
            <div
              key={item}
              className="h-36 animate-pulse rounded-2xl border border-slate-200 bg-white"
            />
          ))}
        </section>
      )}

      {matchesError && isFetched && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-5">
          <AlertCircle size={19} className="mt-0.5 text-red-600" />
          <div>
            <p className="text-sm font-semibold text-red-700">
              Unable to find matching passengers
            </p>
            <p className="mt-1 text-sm text-red-600">
              Please try again in a moment.
            </p>
          </div>
        </div>
      )}

      {isFetched && !matchesLoading && !matchesError && (
        <section className="space-y-4">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#527397]">
                DISCOVER YOUR GROUP
              </p>
              <h2 className="mt-1 text-xl font-semibold text-[#17365d]">
                Matching passengers
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {matches?.length ?? 0} compatible travel requests found.
              </p>
            </div>
          </div>

          {matches?.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-10 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-50 text-slate-400">
                <Users size={24} />
              </div>
              <h3 className="mt-3 font-semibold text-slate-800">
                No matching passengers yet
              </h3>
              <p className="mx-auto mt-1 max-w-md text-sm leading-6 text-slate-500">
                We couldn't find passengers matching your route and departure
                time. Check again later as new travel requests arrive.
              </p>
              <button
                type="button"
                onClick={() => void refetch()}
                className="mt-4 text-sm font-semibold text-[#315b8a] hover:underline"
              >
                Search again
              </button>
            </div>
          )}

          {matches?.map((match) => (
            <article
              key={match.requestId}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-slate-300"
            >
              <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf3fa] text-[#315b8a]">
                    <Users size={21} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                      Compatible travel request
                    </p>
                    <h3 className="mt-1 break-words text-lg font-semibold text-slate-900">
                      {match.destinationAddress}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Departure airport · {match.airportCode}
                    </p>
                  </div>
                </div>

                <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 size={14} />
                  Route compatible
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 border-y border-slate-100 bg-slate-50/70 px-5 py-4 sm:grid-cols-4 sm:px-6">
                <div className="flex items-start gap-2">
                  <Route size={16} className="mt-0.5 shrink-0 text-[#527397]" />
                  <div>
                    <p className="text-xs text-slate-500">Road distance</p>
                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      {match.roadDistanceKm.toFixed(2)} km
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Clock size={16} className="mt-0.5 shrink-0 text-[#527397]" />
                  <div>
                    <p className="text-xs text-slate-500">Est. duration</p>
                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      {Math.round(match.estimatedDurationMinutes)} min
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Users size={16} className="mt-0.5 shrink-0 text-[#527397]" />
                  <div>
                    <p className="text-xs text-slate-500">Seats needed</p>
                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      {match.seatsNeeded}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <CalendarDays size={16} className="mt-0.5 shrink-0 text-[#527397]" />
                  <div>
                    <p className="text-xs text-slate-500">Departure</p>
                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      {formatDate(match.desiredDepartureTime)}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}

          {matches && matches.length > 0 && (
            <section className="rounded-2xl border border-[#dce6f1] bg-[#f7f9fc] p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#315b8a]">
                  <Users size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-[#17365d]">
                    Ready to coordinate your journey?
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Create a group proposal with compatible passengers.
                    Everyone must accept before the group is confirmed.
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled={autoGroup.isPending || !selectedRequestId}
                onClick={() => autoGroup.mutate(selectedRequestId)}
                className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#17365d] px-5 text-sm font-semibold text-white transition hover:bg-[#244b78] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
              >
                {autoGroup.isPending && (
                  <Loader2 size={17} className="animate-spin" />
                )}
                {autoGroup.isPending ? "Creating proposal..." : "Create Group Proposal"}
                {!autoGroup.isPending && <ArrowRight size={16} />}
              </button>

              {autoGroup.isError && (
                <p className="mt-3 text-sm text-red-600" role="alert">
                  {autoGroup.error instanceof Error
                    ? autoGroup.error.message
                    : "Unable to create group proposal. Please try again."}
                </p>
              )}

              {autoGroup.data && (
                <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                  <div className="flex items-center gap-2 text-emerald-800">
                    <CheckCircle2 size={18} />
                    <p className="font-semibold">
                      Group proposal created successfully
                    </p>
                  </div>

                  <p className="mt-3 text-sm text-emerald-800">
                    Proposal ID: {autoGroup.data.id}
                  </p>
                  <p className="mt-1 text-sm text-emerald-800">
                    Status: {autoGroup.data.status}
                  </p>

                  <div className="mt-4 border-t border-emerald-200 pt-3">
                    <p className="text-sm font-semibold text-emerald-900">
                      Group members
                    </p>
                    {autoGroup.data.members.map((member) => (
                      <div
                        key={member.userId}
                        className="mt-2 flex flex-wrap justify-between gap-2 text-sm text-emerald-900"
                      >
                        <span>
                          {member.fullName} · {member.seatsNeeded} seat(s)
                        </span>
                        <span>{member.response}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}
        </section>
      )}
    </div>
  );
}
