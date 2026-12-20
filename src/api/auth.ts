import {
  clearDraft,
  clearTokens,
  getRefreshToken,
  saveHasPlate,
  saveHasProfile,
  saveTokens,
} from "@/lib/token-storage";
import { request } from "./client";

export type SignupResponse = {
  userId: string | number;
};

export type LoginResponse = {
  accessToken: string;
  refreshToken: string;
  userId: string | number;
  hasProfile: boolean;
  hasPlate: boolean;
};

export type CheckIdResponse = {
  available: boolean;
};

export function signup(id: string, email: string, password: string) {
  return request<SignupResponse>("/auth/signup", {
    method: "POST",
    body: { id, email, password },
  });
}

export async function login(id: string, password: string) {
  const data = await request<LoginResponse>("/auth/login", {
    method: "POST",
    body: { id, password },
  });
  await clearDraft();
  await saveTokens(data.accessToken, data.refreshToken);
  await saveHasProfile(data.hasProfile);
  await saveHasPlate(data.hasPlate);
  return data;
}

export async function googleLogin(idToken: string) {
  const data = await request<LoginResponse>("/auth/google", {
    method: "POST",
    body: { idToken },
  });
  await clearDraft();
  await saveTokens(data.accessToken, data.refreshToken);
  await saveHasProfile(data.hasProfile);
  await saveHasPlate(data.hasPlate);
  return data;
}

export function checkId(id: string) {
  return request<CheckIdResponse>(
    `/auth/check-id?id=${encodeURIComponent(id)}`,
  );
}

export async function logout() {
  try {
    const refreshToken = await getRefreshToken();
    if (refreshToken) {
      await request("/auth/logout", {
        method: "POST",
        body: { refreshToken },
      });
    }
  } finally {
    await clearTokens();
  }
}
