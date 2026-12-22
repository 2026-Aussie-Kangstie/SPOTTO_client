import {
  ChatMessage,
  getMessages,
  getRoom,
  RoomDetail,
  sendMessage,
} from "@/api/chat";
import { ApiError } from "@/api/client";
import { getMe } from "@/api/users";
import { SocketMessage, useChatSocket } from "@/hooks/use-chat-socket";
import { useCallback, useEffect, useState } from "react";

const POLL_MS = 10000;

function errorMessage(error: unknown) {
  if (error instanceof ApiError) return error.message;
  return "Something went wrong. Please try again.";
}

export function useChatRoom(roomId: number) {
  const [room, setRoom] = useState<RoomDetail | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [myId, setMyId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const merge = useCallback((incoming: ChatMessage[]) => {
    setMessages((current) => {
      const byId = new Map(current.map((item) => [item.messageId, item]));
      incoming.forEach((item) => byId.set(item.messageId, item));
      return [...byId.values()].sort((a, b) => a.messageId - b.messageId);
    });
  }, []);

  const refresh = useCallback(async () => {
    const page = await getMessages(roomId);
    merge(page.messages);
    setError("");
  }, [roomId, merge]);

  useEffect(() => {
    getRoom(roomId)
      .then(setRoom)
      .catch((e) => setError(errorMessage(e)));
    getMe<{ userId: number }>()
      .then((me) => setMyId(me.userId))
      .catch(() => {});
  }, [roomId]);

  useEffect(() => {
    const run = () => refresh().catch((e) => setError(errorMessage(e)));
    run();
    const timer = setInterval(run, POLL_MS);
    return () => clearInterval(timer);
  }, [refresh]);

  useChatSocket(
    useCallback(
      (message: SocketMessage) => {
        if (message.roomId === roomId) merge([message]);
      },
      [roomId, merge],
    ),
  );

  const send = useCallback(
    async (text: string) => {
      const content = text.trim();
      if (!content || sending) return false;
      setSending(true);
      setError("");
      try {
        const sent = await sendMessage(roomId, content);
        if (myId === null) {
          await refresh();
        } else {
          merge([
            {
              messageId: sent.messageId,
              senderId: myId,
              type: "TEXT",
              content,
              sentAt: sent.sentAt,
            },
          ]);
        }
        return true;
      } catch (e) {
        setError(errorMessage(e));
        return false;
      } finally {
        setSending(false);
      }
    },
    [roomId, myId, sending, merge, refresh],
  );

  return { room, messages, myId, error, sending, send };
}
