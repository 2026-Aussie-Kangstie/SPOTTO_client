import {
  clearTokens,
  getAccessToken,
  getRefreshToken,
  saveTokens,
} from "@/lib/token-storage";

const BASE_URL = process.env.EXPO_PUBLIC_API_URL;

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
};

type RefreshResponse = {
  accessToken: string;
  refreshToken?: string;
};

async function send(path: string, method: string, body: unknown) {
  if (!BASE_URL) throw new Error("EXPO_PUBLIC_API_URL이 .env에 없어요");

  const token = await getAccessToken();

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const text = await res.text();
  let data: unknown = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }

  return { res, data, hadToken: !!token };
}

function toError(status: number, data: unknown) {
  const message =
    data && typeof data === "object" && "message" in data
      ? String(data.message)
      : `요청 실패 (${status})`;
  return new ApiError(status, message);
}

let refreshing: Promise<boolean> | null = null;

async function refreshTokens() {
  const refreshToken = await getRefreshToken();
  if (!refreshToken) return false;

  const { res, data } = await send("/auth/refresh", "POST", { refreshToken });
  if (!res.ok) return false;

  const tokens = data as RefreshResponse;
  await saveTokens(tokens.accessToken, tokens.refreshToken ?? refreshToken);
  return true;
}

function refreshOnce() {
  if (!refreshing) {
    refreshing = refreshTokens()
      .catch(() => false)
      .finally(() => {
        refreshing = null;
      });
  }
  return refreshing;
}

export async function request<T>(
  path: string,
  { method = "GET", body }: RequestOptions = {},
): Promise<T> {
  let { res, data, hadToken } = await send(path, method, body);

  if (res.status === 401 && hadToken && !path.startsWith("/auth/")) {
    if (await refreshOnce()) {
      ({ res, data } = await send(path, method, body));
    } else {
      await clearTokens();
    }
  }

  if (!res.ok) throw toError(res.status, data);

  return data as T;
}
