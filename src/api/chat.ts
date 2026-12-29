import { request } from "./client";
import type { Hobby } from "./users";

export type RoomSummary = {
  roomId: number;
  type?: "GROUP" | "DIRECT";
  name: string;
  memberCount: number;
  maxMembers?: number;
  lastMessage: string | null;
  lastMessageAt: string | null;
  unreadCount: number;
};

export type RoomMember = {
  userId: number;
  plateNumber: string | null;
  nickname?: string | null;
};

export type RoomAppointment = {
  appointmentId: number;
  startsAt: string;
  endsAt: string | null;
  place: { name: string; lat: number; lng: number };
  category: Hobby;
  canVerify: boolean;
};

export type RoomDetail = {
  roomId: number;
  name: string;
  members: RoomMember[];
  appointment: RoomAppointment | null;
  muted: boolean;
};

export type MessageType = "TEXT" | "IMAGE";

export type ChatMessage = {
  messageId: number;
  senderId: number | null;
  type: MessageType;
  content: string;
  sentAt: string;
};

export type MessagesPage = {
  messages: ChatMessage[];
  nextCursor: number | null;
};

export type MessagesParams = {
  cursor?: number;
  limit?: number;
};

export type SentMessage = {
  messageId: number;
  sentAt: string;
};

export async function getRooms() {
  const { rooms } = await request<{ rooms: RoomSummary[] }>("/rooms");
  return rooms;
}

export function getRoom(roomId: number) {
  return request<RoomDetail>(`/rooms/${roomId}`);
}

export function getMessages(roomId: number, params: MessagesParams = {}) {
  const query = new URLSearchParams();
  if (params.cursor !== undefined) query.set("cursor", String(params.cursor));
  if (params.limit !== undefined) query.set("limit", String(params.limit));
  const suffix = query.size > 0 ? `?${query}` : "";
  return request<MessagesPage>(`/rooms/${roomId}/messages${suffix}`);
}

export function sendMessage(
  roomId: number,
  content: string,
  type: MessageType = "TEXT",
) {
  return request<SentMessage>(`/rooms/${roomId}/messages`, {
    method: "POST",
    body: { type, content },
  });
}
