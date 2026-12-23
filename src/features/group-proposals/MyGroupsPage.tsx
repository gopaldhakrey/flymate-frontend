import { Clock, MapPin, Plane, Users, Check, X } from "lucide-react";
import { useGroupProposals } from "./hooks/useGroupProposals";
import { useAuth } from "../auth/context/AuthContext";
import { useRespondToProposal } from "./hooks/useRespondToProposal";

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));

const statusStyles: Record<string, string> = {
  PENDING: "bg-amber-50 text-amber-700",
  ACCEPTED: "bg-green-50 text-green-700",
  REJECTED: "bg-red-50 text-red-700",
  EXPIRED: "bg-slate-100 text-slate-600",
};

export default function MyGroupsPage() {
  const { data: proposals, isLoading, isError, refetch } =
    useGroupProposals();

  const respond = useRespondToProposal();
  const { user } = useAuth();

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl space-y-4">
        {[1, 2].map((item) => (
          <div key={item} className="h-48 animate-pulse rounded-xl bg-slate-100" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-5">
        <p className="font-medium text-red-700">
          Unable to load group proposals.
        </p>
        <button onClick={() => void refetch()} className="mt-3 text-sm font-semibold text-red-700 underline">
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-7">
      <div>
        <p className="text-sm font-medium text-[#527397]">GROUP MANAGEMENT</p>
        <h1 className="mt-2 text-2xl font-semibold text-[#17365d] sm:text-3xl">
          My Groups
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Review group proposals and manage your passenger responses.
        </p>
      </div>

      {!proposals?.length ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-5 py-14 text-center">
          <Users size={30} className="mx-auto text-slate-400" />
          <h2 className="mt-4 text-lg font-semibold text-slate-900">
            No group proposals yet
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Group proposals involving your travel requests will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {proposals.map((proposal) => {
            const currentMember = proposal.members.find(
              (member) => member.userId === user?.id
            );

            const canRespond =
              proposal.status === "PENDING" &&
              currentMember?.response === "PENDING";

            return (
              <article
                key={proposal.id}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <p className="text-xs font-medium text-slate-400">
                      AIRPORT · {proposal.airportCode}
                    </p>
                    <h2 className="mt-2 text-lg font-semibold text-slate-900">
                      {proposal.destinationAddress}
                    </h2>
                  </div>

                  <span className={`w-fit rounded-md px-3 py-1.5 text-xs font-semibold ${
                    statusStyles[proposal.status] ?? "bg-slate-100 text-slate-600"
                  }`}>
                    {proposal.status}
                  </span>
                </div>

                <div className="mt-5 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
                  <div className="flex items-center gap-3">
                    <Plane size={19} className="text-[#527397]" />
                    <div>
                      <p className="text-xs text-slate-400">Airport</p>
                      <p className="text-sm font-medium text-slate-700">
                        {proposal.airportCode}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <MapPin size={19} className="text-[#527397]" />
                    <div>
                      <p className="text-xs text-slate-400">Destination</p>
                      <p className="text-sm font-medium text-slate-700">
                        {proposal.destinationAddress}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Clock size={19} className="text-[#527397]" />
                    <div>
                      <p className="text-xs text-slate-400">Departure</p>
                      <p className="text-sm font-medium text-slate-700">
                        {formatDate(proposal.departureTime)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Users size={19} className="text-[#527397]" />
                    <div>
                      <p className="text-xs text-slate-400">Group members</p>
                      <p className="text-sm font-medium text-slate-700">
                        {proposal.members.length} passengers
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-5">
                  <h3 className="text-sm font-semibold text-slate-800">
                    Passenger responses
                  </h3>

                  <div className="mt-3 space-y-3">
                    {proposal.members.map((member) => (
                      <div key={member.userId} className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="text-sm font-medium text-slate-700">
                            {member.fullName}
                          </p>
                          <p className="text-xs text-slate-400">
                            {member.seatsNeeded} seat(s)
                          </p>
                        </div>
                        <span className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                          statusStyles[member.response] ?? "bg-slate-100 text-slate-600"
                        }`}>
                          {member.response}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {canRespond && (
                  <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
                    <button
                      type="button"
                      disabled={respond.isPending}
                      onClick={() => respond.mutate({
                        proposalId: proposal.id,
                        response: "ACCEPTED",
                      })}
                      className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#17365d] px-4 text-sm font-semibold text-white hover:bg-[#224b78] disabled:opacity-50"
                    >
                      <Check size={16} />
                      Accept
                    </button>

                    <button
                      type="button"
                      disabled={respond.isPending}
                      onClick={() => respond.mutate({
                        proposalId: proposal.id,
                        response: "REJECTED",
                      })}
                      className="inline-flex h-10 items-center gap-2 rounded-lg border border-red-200 bg-white px-4 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50"
                    >
                      <X size={16} />
                      Reject
                    </button>
                  </div>
                )}

                {respond.isError && (
                  <p className="mt-3 text-sm text-red-600" role="alert">
                    Unable to submit your response. Please try again.
                  </p>
                )}

                {proposal.status === "ACCEPTED" && proposal.rideId && (
                  <p className="mt-4 rounded-lg bg-green-50 p-3 text-sm font-medium text-green-800">
                    Group confirmed successfully. Ride ID: {proposal.rideId}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
