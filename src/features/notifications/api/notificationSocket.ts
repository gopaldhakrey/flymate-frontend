import { Client } from "@stomp/stompjs";
import type { IMessage, StompSubscription } from "@stomp/stompjs";

import type { Notification } from "./notificationApi";

const WS_URL = import.meta.env.VITE_WS_URL || "ws://localhost:8081/ws";

export class NotificationSocket {
  private client: Client;
  private subscription: StompSubscription | null = null;
  private manuallyDisconnected = false;

  constructor(accessToken: string) {
    this.client = new Client({
      brokerURL: WS_URL,
      connectHeaders: {
        Authorization: `Bearer ${accessToken}`,
      },
      reconnectDelay: 5000,
      heartbeatIncoming: 10000,
      heartbeatOutgoing: 10000,
    });
  }

  connect(
    onNotification: (notification: Notification) => void,
    onConnected?: () => void,
    onError?: (error: string) => void
  ) {
    this.manuallyDisconnected = false;

    this.client.onConnect = () => {
      this.subscription?.unsubscribe();

      this.subscription = this.client.subscribe(
        "/user/queue/notifications",
        (message: IMessage) => {
          try {
            const notification = JSON.parse(message.body) as Notification;
            onNotification(notification);
          } catch {
            onError?.("Invalid notification received");
          }
        }
      );

      onConnected?.();
    };

    this.client.onStompError = (frame) => {
      onError?.(
        frame.headers["message"] || "Notification connection error"
      );
    };

    this.client.onWebSocketError = () => {
      onError?.("Notification WebSocket connection failed");
    };

    this.client.onWebSocketClose = () => {
      if (!this.manuallyDisconnected) {
        onError?.("Notification connection lost. Reconnecting...");
      }
    };

    this.client.activate();
  }

  disconnect() {
    this.manuallyDisconnected = true;

    this.subscription?.unsubscribe();
    this.subscription = null;

    void this.client.deactivate();
  }
}
