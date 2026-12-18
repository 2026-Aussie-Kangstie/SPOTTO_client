import { makeRedirectUri } from "expo-auth-session";
import { useIdTokenAuthRequest } from "expo-auth-session/providers/google";
import * as WebBrowser from "expo-web-browser";
import { Platform } from "react-native";

WebBrowser.maybeCompleteAuthSession();

type NativeGoogleSignin =
  typeof import("@react-native-google-signin/google-signin");

let nativeGoogleSignin: NativeGoogleSignin | null = null;

function loadNativeGoogleSignin() {
  if (nativeGoogleSignin) return nativeGoogleSignin;
  try {
    nativeGoogleSignin = require("@react-native-google-signin/google-signin");
  } catch {
    throw new Error("Google login needs a development build.");
  }
  nativeGoogleSignin!.GoogleSignin.configure({
    webClientId: process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID,
    iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID,
  });
  return nativeGoogleSignin!;
}

async function getNativeIdToken(): Promise<string | null> {
  const { GoogleSignin, isSuccessResponse } = loadNativeGoogleSignin();
  await GoogleSignin.hasPlayServices();
  const response = await GoogleSignin.signIn();
  if (!isSuccessResponse(response)) return null;
  if (!response.data.idToken) throw new Error("Google login failed");
  return response.data.idToken;
}

export function useGoogleLogin() {
  const [request, , promptAsync] = useIdTokenAuthRequest({
    clientId: process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID,
    redirectUri: makeRedirectUri({ path: "signin" }),
    selectAccount: true,
  });

  const getGoogleIdToken = async (): Promise<string | null> => {
    if (Platform.OS !== "web") return getNativeIdToken();

    const result = await promptAsync();
    if (result.type === "error") {
      throw new Error(result.error?.message ?? "Google login failed");
    }
    if (result.type !== "success") return null;
    if (!result.params.id_token) throw new Error("Google login failed");
    return result.params.id_token;
  };

  return { isReady: Platform.OS !== "web" || !!request, getGoogleIdToken };
}
