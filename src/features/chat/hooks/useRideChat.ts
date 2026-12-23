import { useCallback, useEffect, useRef, useState } from "react";
import type { IMessage } from "@stomp/stompjs";
import { ChatSocket } from "../api/chatSocket";
import { chatApi } from "../api/chatApi";

export interface ChatMessage {
  id: string;
  rideId: string;
  senderUserId: string;
  senderName: string;
  content: string;
  createdAt: string;
}

function mergeMessages(
  current: ChatMessage[],
  incoming: ChatMessage[]
): ChatMessage[] {
  const messages = new Map<string, ChatMessage>();

  [...current, ...incoming].forEach((message) => {
    messages.set(message.id, message);
  });

  return Array.from(messages.values()).sort(
    (a, b) =>
      new Date(a.createdAt).getTime() -
      new Date(b.createdAt).getTime()
  );
}

export function useRideChat(
  rideId: string,
  accessToken: string | null
) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const socketRef = useRef<ChatSocket | null>(null);

  useEffect(() => {
    if (!rideId || !accessToken) {
      setMessages([]);
      setIsConnected(false);
      return;
    }

    let active = true;

    setMessages([]);
    setIsLoadingHistory(true);
    setError(null);

    chatApi
      .getHistory(rideId, { page: 0, size: 50 })
      .then((history) => {
        if (!active) return;
        setMessages((previous) => mergeMessages(previous, history));
      })
      .catch(() => {
        if (active) {
          setError("Unable to load chat history");
        }
      })
      .finally(() => {
        if (active) {
          setIsLoadingHistory(false);
        }
      });

    const socket = new ChatSocket(accessToken, rideId);
    socketRef.current = socket;

    socket.connect(
      (message: IMessage) => {
        if (!active) return;

        try {
          const parsed: ChatMessage = JSON.parse(message.body);

          setMessages((previous) =>
            mergeMessages(previous, [parsed])
          );
        } catch {
          setError("Unable to read chat message");
        }
      },
      () => {
        if (active) {
          setIsConnected(true);
          setError(null);
        }
      },
      (messageError) => {
        if (active) {
          setError(messageError);
        }
      }
    );

    return () => {
      active = false;
      socketRef.current = null;
      setIsConnected(false);
      socket.disconnect();
    };
  }, [rideId, accessToken]);

  const sendMessage = useCallback((content: string) => {
    const trimmed = content.trim();

    if (!trimmed) return;

    if (!socketRef.current) {
      setError("Chat connection is not available");
      return;
    }

    try {
      socketRef.current.sendMessage(trimmed);
    } catch {
      setError("Unable to send message. Check your connection.");
    }
  }, []);

  return {
    messages,
    isConnected,
    isLoadingHistory,
    error,
    sendMessage,
  };
}
