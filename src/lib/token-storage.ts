import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

const ACCESS_KEY = "accessToken";
const REFRESH_KEY = "refreshToken";
const PROFILE_KEY = "hasProfile";

const hasLocalStorage = () =>
  Platform.OS === "web" && typeof localStorage !== "undefined";

async function setItem(key: string, value: string) {
  if (Platform.OS === "web") {
    if (hasLocalStorage()) localStorage.setItem(key, value);
    return;
  }
  await SecureStore.setItemAsync(key, value);
}

async function getItem(key: string) {
  if (Platform.OS === "web") {
    return hasLocalStorage() ? localStorage.getItem(key) : null;
  }
  return SecureStore.getItemAsync(key);
}

async function removeItem(key: string) {
  if (Platform.OS === "web") {
    if (hasLocalStorage()) localStorage.removeItem(key);
    return;
  }
  await SecureStore.deleteItemAsync(key);
}

export async function saveTokens(accessToken: string, refreshToken: string) {
  await setItem(ACCESS_KEY, accessToken);
  await setItem(REFRESH_KEY, refreshToken);
}

export const getAccessToken = () => getItem(ACCESS_KEY);
export const getRefreshToken = () => getItem(REFRESH_KEY);

export const saveHasProfile = (hasProfile: boolean) =>
  setItem(PROFILE_KEY, String(!!hasProfile));
export const getHasProfile = async () =>
  (await getItem(PROFILE_KEY)) !== "false";

export async function clearTokens() {
  await removeItem(ACCESS_KEY);
  await removeItem(REFRESH_KEY);
  await removeItem(PROFILE_KEY);
}
