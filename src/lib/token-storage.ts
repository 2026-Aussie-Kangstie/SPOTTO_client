import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

const ACCESS_KEY = "accessToken";
const REFRESH_KEY = "refreshToken";
const PROFILE_KEY = "hasProfile";
const PLATE_KEY = "hasPlate";
const DRAFT_KEY = "onboardingDraft";

export type OnboardingDraft = {
  state: string;
  location: string;
  nickname: string;
  hobby: string;
};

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

export const saveHasPlate = (hasPlate: boolean) =>
  setItem(PLATE_KEY, String(!!hasPlate));
export const getHasPlate = async () => (await getItem(PLATE_KEY)) !== "false";

let draftQueue: Promise<void> = Promise.resolve();

function enqueueDraft(task: () => Promise<void>) {
  draftQueue = draftQueue.then(task).catch((err) => console.warn(err));
  return draftQueue;
}

export const saveDraft = (draft: OnboardingDraft) =>
  enqueueDraft(() => setItem(DRAFT_KEY, JSON.stringify(draft)));
export const clearDraft = () => enqueueDraft(() => removeItem(DRAFT_KEY));

export async function getDraft(): Promise<Partial<OnboardingDraft> | null> {
  await draftQueue;
  const saved = await getItem(DRAFT_KEY);
  return saved ? JSON.parse(saved) : null;
}

export async function clearTokens() {
  await clearDraft();
  await removeItem(ACCESS_KEY);
  await removeItem(REFRESH_KEY);
  await removeItem(PROFILE_KEY);
  await removeItem(PLATE_KEY);
}
