import {
  getAccessToken,
  getHasPlate,
  getHasProfile,
} from "@/lib/token-storage";
import { Redirect } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

type StartScreen = "signin" | "onboarding" | "plate" | "main";

async function getStartScreen(): Promise<StartScreen> {
  try {
    if (!(await getAccessToken())) return "signin";
    if (!(await getHasProfile())) return "onboarding";
    return (await getHasPlate()) ? "main" : "plate";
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
  if (screen === "plate") return <Redirect href="/plate" />;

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
