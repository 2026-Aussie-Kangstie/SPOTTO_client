import { makeRedirectUri } from "expo-auth-session";
import { useIdTokenAuthRequest } from "expo-auth-session/providers/google";
import * as WebBrowser from "expo-web-browser";
import { Platform } from "react-native";

// 구글 로그인 팝업이 /signin으로 돌아왔을 때 결과를 넘기고 창을 닫는다.
WebBrowser.maybeCompleteAuthSession();

// 지금은 웹만 지원한다. 앱은 네이티브 라이브러리와 개발 빌드가 필요하다.
export function useGoogleLogin() {
  const [request, , promptAsync] = useIdTokenAuthRequest({
    clientId: process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID,
    redirectUri: makeRedirectUri({ path: "signin" }),
    selectAccount: true,
  });

  /** 구글 idToken을 돌려준다. 사용자가 창을 닫으면 null. */
  const getGoogleIdToken = async (): Promise<string | null> => {
    if (Platform.OS !== "web") {
      throw new Error("Google login is only available on web for now.");
    }

    const result = await promptAsync();
    if (result.type === "error") {
      throw new Error(result.error?.message ?? "Google login failed");
    }
    if (result.type !== "success") return null;
    if (!result.params.id_token) throw new Error("Google login failed");
    return result.params.id_token;
  };

  return { isReady: !!request, getGoogleIdToken };
}
