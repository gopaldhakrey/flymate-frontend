import { Client } from "@stomp/stompjs";
import type { IMessage, StompSubscription } from "@stomp/stompjs";

const WS_URL = import.meta.env.VITE_WS_URL || "ws://localhost:8081/ws";

export class ChatSocket {
  private client: Client;
  private subscription: StompSubscription | null = null;
  private readonly rideId: string;

  constructor(
    accessToken: string,
    rideId: string
  ) {
    this.rideId = rideId;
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
    onMessage: (message: IMessage) => void,
    onConnected?: () => void,
    onError?: (error: string) => void
  ) {
    this.client.onConnect = () => {
      this.subscription = this.client.subscribe(
        `/topic/rides/${this.rideId}/chat`,
        onMessage
      );

      onConnected?.();
    };

    this.client.onStompError = (frame) => {
      onError?.(
        frame.headers["message"] || "Chat connection error"
      );
    };

    this.client.onWebSocketError = () => {
      onError?.("WebSocket connection failed");
    };

    this.client.activate();
  }

  sendMessage(content: string) {
    if (!this.client.connected) {
      throw new Error("Chat is not connected");
    }

    this.client.publish({
      destination: `/app/rides/${this.rideId}/chat.send`,
      body: JSON.stringify({ content }),
    });
  }

  disconnect() {
    this.subscription?.unsubscribe();
    this.subscription = null;

    void this.client.deactivate();
  }
}
