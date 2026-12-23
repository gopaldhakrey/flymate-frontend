import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  MessageCircle,
  CheckCheck,
  Clock,
  Plane,
  ArrowUpRight,
  Inbox,
  Trash2,
  X,
} from "lucide-react";

import { useNotifications } from "./hooks/useNotifications";
import { useMarkNotificationAsRead } from "./hooks/useMarkNotificationAsRead";
import { useDeleteNotification } from "./hooks/useDeleteNotification";
import { useDeleteAllReadNotifications } from "./hooks/useDeleteAllReadNotifications";
import type { Notification } from "./api/notificationApi";

type SectionType = "CHAT" | "UPDATES";
type FilterType = "ALL" | "UNREAD";

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));

const isChatNotification = (notification: Notification) =>
  notification.type === "NEW_CHAT_MESSAGE";

export default function NotificationsPage() {
  const [section, setSection] = useState<SectionType>("CHAT");
  const [filter, setFilter] = useState<FilterType>("ALL");
  const [deleteTarget, setDeleteTarget] = useState<Notification | null>(null);
  const [showClearConfirmation, setShowClearConfirmation] = useState(false);

  const navigate = useNavigate();

  const {
    data: notifications = [],
    isLoading,
    isError,
    refetch,
  } = useNotifications();

  const markAsRead = useMarkNotificationAsRead();
  const deleteNotification = useDeleteNotification();
  const deleteAllRead = useDeleteAllReadNotifications();

  const chatNotifications = useMemo(
    () => notifications.filter(isChatNotification),
    [notifications]
  );

  const updateNotifications = useMemo(
    () => notifications.filter((item) => !isChatNotification(item)),
    [notifications]
  );

  const activeNotifications =
    section === "CHAT" ? chatNotifications : updateNotifications;

  const unreadChatCount = chatNotifications.filter(
    (item) => !item.isRead
  ).length;

  const unreadUpdateCount = updateNotifications.filter(
    (item) => !item.isRead
  ).length;

  const unreadCount = unreadChatCount + unreadUpdateCount;

  const readCount = activeNotifications.filter(
    (item) => item.isRead
  ).length;

  const filteredNotifications = activeNotifications.filter((notification) =>
    filter === "UNREAD" ? !notification.isRead : true
  );

  const handleNotificationClick = (notification: Notification) => {
    if (!notification.isRead) {
      markAsRead.mutate(notification.id);
    }

    if (
      notification.referenceType === "RIDE" &&
      notification.referenceId
    ) {
      navigate(`/dashboard/rides/${notification.referenceId}`);
    }
  };

  const handleMarkAsRead = (notification: Notification) => {
    if (!notification.isRead) {
      markAsRead.mutate(notification.id);
    }
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;

    deleteNotification.mutate(deleteTarget.id, {
      onSuccess: () => setDeleteTarget(null),
    });
  };

  const confirmClearRead = () => {
    deleteAllRead.mutate(undefined, {
      onSuccess: () => setShowClearConfirmation(false),
    });
  };

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl space-y-5">
        <div className="h-28 animate-pulse rounded-2xl bg-slate-100" />
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="h-28 animate-pulse rounded-2xl bg-slate-100" />
          <div className="h-28 animate-pulse rounded-2xl bg-slate-100" />
        </div>
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-24 animate-pulse rounded-2xl bg-slate-100"
          />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
        <p className="font-semibold text-red-700">
          Unable to load notifications.
        </p>
        <p className="mt-1 text-sm text-red-600">
          Please check your connection and try again.
        </p>
        <button
          onClick={() => void refetch()}
          className="mt-4 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-red-700 shadow-sm hover:bg-red-100"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-7 pb-8">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-[#527397]">
            YOUR FLYMATE ACTIVITY
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#17365d]">
            Notifications
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Your conversations and important travel updates, all in one place.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
          <Bell size={18} className="text-[#527397]" />
          <span className="text-sm font-semibold text-slate-700">
            {unreadCount} unread
          </span>
        </div>
      </div>

      {/* Category cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => {
            setSection("CHAT");
            setFilter("ALL");
          }}
          className={`rounded-2xl border p-5 text-left transition-all ${
            section === "CHAT"
              ? "border-blue-300 bg-blue-50/60 shadow-sm ring-1 ring-blue-100"
              : "border-slate-200 bg-white hover:border-blue-200 hover:bg-slate-50"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
              <MessageCircle size={21} />
            </div>
            {unreadChatCount > 0 && (
              <span className="rounded-full bg-blue-600 px-2.5 py-1 text-xs font-semibold text-white">
                {unreadChatCount} unread
              </span>
            )}
          </div>
          <h2 className="mt-4 text-lg font-semibold text-[#17365d]">
            Chat messages
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Messages from passengers in your travel groups.
          </p>
          <p className="mt-3 text-sm font-semibold text-blue-700">
            {chatNotifications.length} messages
            <ArrowUpRight size={15} className="ml-1 inline" />
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            setSection("UPDATES");
            setFilter("ALL");
          }}
          className={`rounded-2xl border p-5 text-left transition-all ${
            section === "UPDATES"
              ? "border-blue-300 bg-blue-50/60 shadow-sm ring-1 ring-blue-100"
              : "border-slate-200 bg-white hover:border-blue-200 hover:bg-slate-50"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-[#17365d]">
              <Plane size={21} />
            </div>
            {unreadUpdateCount > 0 && (
              <span className="rounded-full bg-blue-600 px-2.5 py-1 text-xs font-semibold text-white">
                {unreadUpdateCount} unread
              </span>
            )}
          </div>
          <h2 className="mt-4 text-lg font-semibold text-[#17365d]">
            FlyMate updates
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Group proposals, confirmations and travel activity.
          </p>
          <p className="mt-3 text-sm font-semibold text-blue-700">
            {updateNotifications.length} activity updates
            <ArrowUpRight size={15} className="ml-1 inline" />
          </p>
        </button>
      </div>

      {/* Active notification section */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                section === "CHAT"
                  ? "bg-blue-50 text-blue-700"
                  : "bg-slate-100 text-[#17365d]"
              }`}
            >
              {section === "CHAT" ? (
                <MessageCircle size={20} />
              ) : (
                <Bell size={20} />
              )}
            </div>
            <div>
              <h2 className="font-semibold text-[#17365d]">
                {section === "CHAT" ? "Chat messages" : "FlyMate updates"}
              </h2>
              <p className="text-xs text-slate-500">
                {activeNotifications.length} total ·{" "}
                {section === "CHAT" ? unreadChatCount : unreadUpdateCount} unread
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {readCount > 0 && (
              <button
                type="button"
                onClick={() => setShowClearConfirmation(true)}
                disabled={deleteAllRead.isPending}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
              >
                <Trash2 size={14} />
                Clear read
              </button>
            )}

            <div className="flex w-fit rounded-lg bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setFilter("ALL")}
                className={`rounded-md px-4 py-2 text-xs font-semibold transition ${
                  filter === "ALL"
                    ? "bg-white text-[#17365d] shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => setFilter("UNREAD")}
                className={`rounded-md px-4 py-2 text-xs font-semibold transition ${
                  filter === "UNREAD"
                    ? "bg-white text-[#17365d] shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Unread
              </button>
            </div>
          </div>
        </div>

        {/* Notification list */}
        {filteredNotifications.length === 0 ? (
          <div className="px-5 py-16 text-center sm:px-8">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
              {section === "CHAT" ? (
                <MessageCircle size={25} />
              ) : (
                <Inbox size={25} />
              )}
            </div>
            <h3 className="mt-4 text-base font-semibold text-slate-800">
              {filter === "UNREAD"
                ? "You're all caught up"
                : section === "CHAT"
                  ? "No chat messages yet"
                  : "No FlyMate updates yet"}
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
              {filter === "UNREAD"
                ? "There are no unread notifications in this section."
                : section === "CHAT"
                  ? "Messages from your confirmed travel groups will appear here."
                  : "Updates about your group proposals and rides will appear here."}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredNotifications.map((notification) => {
              const isChat = isChatNotification(notification);
              const canOpenRide =
                notification.referenceType === "RIDE" &&
                Boolean(notification.referenceId);

              return (
                <article
                  key={notification.id}
                  className={`flex gap-3 px-5 py-5 transition-colors sm:gap-4 sm:px-6 ${
                    notification.isRead
                      ? "bg-white hover:bg-slate-50/70"
                      : "bg-blue-50/30 hover:bg-blue-50/60"
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      isChat
                        ? notification.isRead
                          ? "bg-slate-100 text-slate-600"
                          : "bg-blue-100 text-blue-700"
                        : notification.isRead
                          ? "bg-slate-100 text-slate-600"
                          : "bg-indigo-50 text-[#17365d]"
                    }`}
                  >
                    {isChat ? (
                      <MessageCircle size={20} />
                    ) : (
                      <Plane size={20} />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-semibold text-slate-900">
                            {notification.title}
                          </h3>
                          {isChat && (
                            <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-blue-700">
                              Chat
                            </span>
                          )}
                        </div>
                        <p className="mt-1 break-words text-sm leading-6 text-slate-600">
                          {notification.message}
                        </p>
                      </div>

                      {!notification.isRead && (
                        <span
                          className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-blue-600"
                          title="Unread"
                        />
                      )}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                        <Clock size={13} />
                        {formatDate(notification.createdAt)}
                      </span>

                      <div className="flex flex-wrap items-center gap-3">
                        {!notification.isRead && (
                          <button
                            type="button"
                            disabled={markAsRead.isPending}
                            onClick={() => handleMarkAsRead(notification)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#17365d] disabled:opacity-50"
                          >
                            <CheckCheck size={14} />
                            Mark as read
                          </button>
                        )}

                        {canOpenRide && (
                          <button
                            type="button"
                            onClick={() => handleNotificationClick(notification)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#17365d] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#244b78]"
                          >
                            {isChat ? "Open chat" : "View ride"}
                            <ArrowUpRight size={14} />
                          </button>
                        )}

                        <button
                          type="button"
                          aria-label="Delete notification"
                          title="Delete notification"
                          disabled={deleteNotification.isPending}
                          onClick={() => setDeleteTarget(notification)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Individual delete confirmation */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-notification-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <Trash2 size={21} />
              </div>
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                disabled={deleteNotification.isPending}
                aria-label="Close dialog"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>
            <h3
              id="delete-notification-title"
              className="mt-4 text-lg font-semibold text-[#17365d]"
            >
              Delete this notification?
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              This notification will be permanently removed from your history.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                disabled={deleteNotification.isPending}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Keep it
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                disabled={deleteNotification.isPending}
                className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
              >
                {deleteNotification.isPending ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Clear read confirmation */}
      {showClearConfirmation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="clear-read-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
                <Trash2 size={21} />
              </div>
              <button
                type="button"
                onClick={() => setShowClearConfirmation(false)}
                disabled={deleteAllRead.isPending}
                aria-label="Close dialog"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>
            <h3
              id="clear-read-title"
              className="mt-4 text-lg font-semibold text-[#17365d]"
            >
              Clear read notifications?
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              This will permanently delete {readCount} read{" "}
              {section === "CHAT" ? "chat messages" : "FlyMate updates"}.
              Unread notifications will remain safe.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowClearConfirmation(false)}
                disabled={deleteAllRead.isPending}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmClearRead}
                disabled={deleteAllRead.isPending}
                className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
              >
                {deleteAllRead.isPending ? "Clearing..." : "Clear read"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
