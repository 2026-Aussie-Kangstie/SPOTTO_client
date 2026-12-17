import { getAccessToken, getHasProfile } from "@/lib/token-storage";
import { Redirect } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

type StartScreen = "signin" | "onboarding" | "main";

async function getStartScreen(): Promise<StartScreen> {
  try {
    if (!(await getAccessToken())) return "signin";
    return (await getHasProfile()) ? "main" : "onboarding";
  } catch (err) {
    console.warn(err);
    return "signin";
  }
}

export default function HomeScreen() {
  const [screen, setScreen] = useState<StartScreen | null>(null);

  useEffect(() => {
    getStartScreen().then(setScreen);
  }, []);

  useEffect(() => {
    if (screen === "main") SplashScreen.hide();
  }, [screen]);

  if (screen === null) return null;
  if (screen === "signin") return <Redirect href="/(auth)/signin" />;
  if (screen === "onboarding")
    return <Redirect href="/(onboarding)/location" />;

  return (
    <View style={styles.container}>
      <Text>SPOTTO</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
