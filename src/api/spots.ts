import { request } from "./client";
import type { Hobby } from "./users";

export type Spot = {
  spotId: number;
  lat: number;
  lng: number;
  category: Hobby;
  plateNumber: string | null;
  isMine: boolean;
  placeName?: string;
  startsAt?: string;
  endsAt?: string;
  title?: string | null;
  memberCount?: number;
  maxMembers?: number;
  description?: string | null;
  autoAccept?: boolean;
  myRequestStatus?: string | null;
  host?: SpotHost;
  status?: string;
  roomId?: number | null;
};

export type SpotHost = {
  userId: number;
  plateNumber: string | null;
  nickname?: string | null;
};

export type SpotDetail = {
  spotId: number;
  host: SpotHost;
  category: Hobby;
  place: { name: string; lat: number; lng: number };
  startsAt: string;
  endsAt: string;
  title: string | null;
  memberCount: number;
  maxMembers: number;
  description: string | null;
  autoAccept: boolean;
  status: string;
  myRequestStatus: string | null;
  roomId: number | null;
};

export type Place = {
  placeId: number;
  name: string;
  address: string | null;
  lat: number;
  lng: number;
};

export type SpotsParams = {
  lat: number;
  lng: number;
  radius?: number;
  category?: Hobby;
};

export type CreateSpotRequest = {
  category: Hobby;
  placeId: number;
  startsAt: string;
  endsAt: string;
  title: string;
  maxMembers: number;
  description?: string;
  autoAccept?: boolean;
};

export function getSpots({ lat, lng, radius, category }: SpotsParams) {
  const params = new URLSearchParams({ lat: String(lat), lng: String(lng) });
  if (radius !== undefined) params.set("radius", String(radius));
  if (category) params.set("category", category);

  return request<{ spots: Spot[] }>(`/spots?${params}`);
}

export function searchPlaces(query: string) {
  const params = new URLSearchParams({ query });

  return request<{ places: Place[] }>(`/places?${params}`);
}

export function createSpot(body: CreateSpotRequest) {
  return request<{ spotId: number }>("/spots", { method: "POST", body });
}

export function getSpotDetail(spotId: number) {
  return request<SpotDetail>(`/spots/${spotId}`);
}

export function withDetail(
  spot: Spot | undefined,
  detail: SpotDetail,
  isMine = false,
): Spot {
  return {
    ...spot,
    spotId: detail.spotId,
    lat: detail.place.lat,
    lng: detail.place.lng,
    category: detail.category,
    plateNumber: detail.host.plateNumber,
    isMine: (spot?.isMine ?? false) || isMine,
    placeName: detail.place.name,
    startsAt: detail.startsAt,
    endsAt: detail.endsAt,
    title: detail.title,
    memberCount: detail.memberCount,
    maxMembers: detail.maxMembers,
    description: detail.description,
    autoAccept: detail.autoAccept,
    myRequestStatus: detail.myRequestStatus,
    host: detail.host,
    status: detail.status,
    roomId: detail.roomId,
  };
}

export function closeSpot(spotId: number) {
  return request(`/spots/${spotId}`, { method: "DELETE" });
}

export type SpotRequestResult = {
  requestId: number;
  status: string;
  roomId: number | null;
};

export function requestSpot(spotId: number) {
  return request<SpotRequestResult>(`/spots/${spotId}/requests`, {
    method: "POST",
  });
}

export function cancelSpotRequest(spotId: number) {
  return request(`/spots/${spotId}/requests/me`, { method: "DELETE" });
}

export type ReceivedRequest = {
  requestId: number;
  user: { userId: number; plateNumber: string | null; nickname: string | null };
  status: string;
  requestedAt: string;
};

export function getSpotRequests(spotId: number) {
  return request<{ requests: ReceivedRequest[] }>(`/spots/${spotId}/requests`);
}

export function respondToRequest(
  spotId: number,
  requestId: number,
  status: "ACCEPTED" | "REJECTED",
) {
  return request<SpotRequestResult>(`/spots/${spotId}/requests/${requestId}`, {
    method: "PATCH",
    body: { status },
  });
}

export function getPlaces() {
  return searchPlaces(" ");
}
