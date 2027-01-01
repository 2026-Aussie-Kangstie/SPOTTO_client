import { useFonts } from "expo-font";
import { Stack, usePathname } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const pathname = usePathname();
  const [loaded, error] = useFonts({
    "Pretendard-Regular": require("@/assets/fonts/Pretendard/Pretendard-Regular.otf"),
    "Pretendard-Medium": require("@/assets/fonts/Pretendard/Pretendard-Medium.otf"),
    "Pretendard-SemiBold": require("@/assets/fonts/Pretendard/Pretendard-SemiBold.otf"),
    "Pretendard-Bold": require("@/assets/fonts/Pretendard/Pretendard-Bold.otf"),
    "Dosis-Medium": require("@/assets/fonts/Dosis/Dosis-Medium.ttf"),
    "Dosis-SemiBold": require("@/assets/fonts/Dosis/Dosis-SemiBold.ttf"),
    "Dosis-Bold": require("@/assets/fonts/Dosis/Dosis-Bold.ttf"),
  });

  const isReady = loaded || !!error;

  useEffect(() => {
    if (isReady && pathname !== "/") SplashScreen.hide();
  }, [isReady, pathname]);

  if (!isReady) return null;
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false }} />
    </GestureHandlerRootView>
  );
}
