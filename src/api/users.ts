import { request } from "./client";

export type Hobby =
  | "SPORT"
  | "PHOTO"
  | "FOOD"
  | "SHOPPING"
  | "CULTURE"
  | "ENTERTAINMENT"
  | "TRAVEL"
  | "CRAFT";

export type ProfileRequest = {
  state: string;
  location: string;
  nickname: string;
  hobby: Hobby;
};

export function getMe<T = unknown>() {
  return request<T>("/users/me");
}

export function saveProfile(profile: ProfileRequest) {
  return request<unknown>("/users/me/profile", {
    method: "POST",
    body: profile,
  });
}

export type PlateResponse = {
  plateNumber: string;
  region: string;
};

export function issuePlate() {
  return request<PlateResponse>("/users/me/plate", { method: "POST" });
}
