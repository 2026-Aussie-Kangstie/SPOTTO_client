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

export function getPlaces() {
  return searchPlaces(" ");
}
