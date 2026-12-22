import {
  clearDraft,
  clearTokens,
  getRefreshToken,
  saveHasPlate,
  saveHasProfile,
  saveTokens,
} from "@/lib/token-storage";
import { request } from "./client";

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

async function saveSession(data: LoginResponse) {
  await clearDraft();
  await saveTokens(data.accessToken, data.refreshToken);
  await saveHasProfile(data.hasProfile);
  await saveHasPlate(data.hasPlate);
  return data;
}

export async function signup(id: string, email: string, password: string) {
  const data = await request<Partial<LoginResponse>>("/auth/signup", {
    method: "POST",
    body: { id, email, password },
  });
  if (data.accessToken && data.refreshToken) {
    return saveSession({
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
      userId: data.userId ?? "",
      hasProfile: data.hasProfile ?? false,
      hasPlate: data.hasPlate ?? false,
    });
  }
  return login(id, password);
}

export async function login(id: string, password: string) {
  const data = await request<LoginResponse>("/auth/login", {
    method: "POST",
    body: { id, password },
  });
  return saveSession(data);
}

export async function googleLogin(idToken: string) {
  const data = await request<LoginResponse>("/auth/google", {
    method: "POST",
    body: { idToken },
  });
  return saveSession(data);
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

export function sendResetCode(email: string) {
  return request("/auth/email/send", { method: "POST", body: { email } });
}

export function verifyResetCode(email: string, code: string) {
  return request("/auth/email/verify", {
    method: "POST",
    body: { email, code },
  });
}

export function resetPassword(
  email: string,
  code: string,
  newPassword: string,
) {
  return request("/auth/password", {
    method: "PATCH",
    body: { email, code, newPassword },
  });
}
