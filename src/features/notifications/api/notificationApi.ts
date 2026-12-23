import { api } from "../../../lib/api/axios";

export interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  referenceType: string;
  referenceId: string;
  isRead: boolean;
  createdAt: string;
}

export interface UnreadCountResponse {
  unreadCount: number;
}

export interface DeleteNotificationsResponse {
  deletedCount: number;
}

export const notificationApi = {
  getAll: async (): Promise<Notification[]> => {
    const response = await api.get<Notification[]>("/notifications");
    return response.data;
  },

  getUnreadCount: async (): Promise<number> => {
    const response = await api.get<UnreadCountResponse>(
      "/notifications/unread-count"
    );
    return response.data.unreadCount;
  },

  markAsRead: async (notificationId: string): Promise<void> => {
    await api.patch(`/notifications/${notificationId}/read`);
  },

  deleteOne: async (notificationId: string): Promise<void> => {
    await api.delete(`/notifications/${notificationId}`);
  },

  deleteAllRead: async (): Promise<number> => {
    const response = await api.delete<DeleteNotificationsResponse>(
      "/notifications/read"
    );
    return response.data.deletedCount;
  },
};
