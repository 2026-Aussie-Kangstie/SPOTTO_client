import type { MessageType } from "@/api/chat";
import { getAccessToken } from "@/lib/token-storage";
import { useEffect, useRef } from "react";

const BASE_URL = process.env.EXPO_PUBLIC_API_URL;
const RECONNECT_MS = 3000;

export type SocketMessage = {
  roomId: number;
  messageId: number;
  senderId: number | null;
  type: MessageType;
  content: string;
  sentAt: string;
};

export function useChatSocket(onMessage: (message: SocketMessage) => void) {
  const handlerRef = useRef(onMessage);

  useEffect(() => {
    handlerRef.current = onMessage;
  }, [onMessage]);

  useEffect(() => {
    if (!BASE_URL) return;
    let socket: WebSocket | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let stopped = false;

    const retry = () => {
      if (!stopped) timer = setTimeout(connect, RECONNECT_MS);
    };

    const connect = async () => {
      const token = await getAccessToken();
      if (stopped) return;
      if (!token) {
        retry();
        return;
      }
      const url = `${BASE_URL.replace(/^http/, "ws")}/ws?token=${encodeURIComponent(token)}`;
      socket = new WebSocket(url);
      socket.onmessage = (event) => {
        try {
          const payload = JSON.parse(String(event.data));
          if (payload.event === "message:new") handlerRef.current(payload.data);
        } catch {
          return;
        }
      };
      socket.onclose = retry;
    };

    connect();

    return () => {
      stopped = true;
      clearTimeout(timer);
      socket?.close();
    };
  }, []);
}
