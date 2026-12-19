import { request } from "./client";

const cache = new Map<string, Promise<string[]>>();

export function getLocations(stateCode: string) {
  const cached = cache.get(stateCode);
  if (cached) return cached;

  const promise = request<string[]>(
    `/locations?state=${encodeURIComponent(stateCode)}`,
  ).catch((err) => {
    cache.delete(stateCode);
    throw err;
  });
  cache.set(stateCode, promise);
  return promise;
}
