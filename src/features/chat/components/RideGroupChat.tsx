import { useEffect, useRef, useState } from "react";
import { useAuth } from "../../auth/context/AuthContext";
import { useRideChat } from "../hooks/useRideChat";

interface RideGroupChatProps {
  rideId: string;
  isRideCompleted: boolean;
}

export default function RideGroupChat({
  rideId,
  isRideCompleted,
}: RideGroupChatProps) {
  const { accessToken, user } = useAuth();

  const {
    messages,
    isConnected,
    isLoadingHistory,
    error,
    sendMessage,
  } = useRideChat(rideId, accessToken);

  const [message, setMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isRideCompleted || !message.trim() || !isConnected) return;

    sendMessage(message);
    setMessage("");
  };

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Group Chat</h2>
          <p className="mt-1 text-xs text-slate-500">
            {isRideCompleted
              ? "Your completed ride's conversation history."
              : "Coordinate with your confirmed travel group."}
          </p>
        </div>

        {!isRideCompleted && (
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              isConnected
                ? "bg-green-50 text-green-700"
                : "bg-amber-50 text-amber-700"
            }`}
          >
            {isConnected ? "Connected" : "Connecting..."}
          </span>
        )}

        {isRideCompleted && (
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            Read only
          </span>
        )}
      </div>

      <div className="h-96 space-y-4 overflow-y-auto bg-slate-50 p-4 sm:p-5">
        {isLoadingHistory && (
          <p className="text-center text-sm text-slate-500">
            Loading messages...
          </p>
        )}

        {!isLoadingHistory && messages.length === 0 && (
          <div className="flex h-full items-center justify-center">
            <p className="text-center text-sm text-slate-500">
              No messages yet.
            </p>
          </div>
        )}

        {messages.map((item) => {
          const isOwnMessage = item.senderUserId === user?.id;

          return (
            <div
              key={item.id}
              className={`flex ${isOwnMessage ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-xl px-4 py-3 sm:max-w-[75%] ${
                  isOwnMessage
                    ? "bg-[#17365d] text-white"
                    : "border border-slate-200 bg-white text-slate-800"
                }`}
              >
                {!isOwnMessage && (
                  <p className="mb-1 text-xs font-semibold text-[#17365d]">
                    {item.senderName}
                  </p>
                )}

                <p className="break-words text-sm">{item.content}</p>

                <p
                  className={`mt-2 text-right text-[10px] ${
                    isOwnMessage ? "text-slate-300" : "text-slate-400"
                  }`}
                >
                  {new Date(item.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          );
        })}

        <div ref={messagesEndRef} />
      </div>

      {error && (
        <p className="border-t border-red-100 bg-red-50 px-5 py-2 text-xs text-red-700">
          {error}
        </p>
      )}

      {isRideCompleted ? (
        <div className="border-t border-slate-100 bg-slate-50 px-5 py-4 text-center text-sm text-slate-500">
          This ride is completed. Chat is now read-only.
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="flex gap-2 border-t border-slate-100 p-4"
        >
          <input
            type="text"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            maxLength={2000}
            placeholder="Write a message..."
            disabled={!isConnected}
            className="min-w-0 flex-1 rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#17365d] focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
          />

          <button
            type="submit"
            disabled={!isConnected || !message.trim()}
            className="rounded-lg bg-[#17365d] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#244a78] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Send
          </button>
        </form>
      )}
    </section>
  );
}
