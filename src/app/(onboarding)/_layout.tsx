import { ApiError } from "@/api/client";
import { Hobby, saveProfile } from "@/api/users";
import { CITIES } from "@/constants/australia";
import { HOBBIES } from "@/constants/hobbies";
import { Colors, Fonts } from "@/constants/theme";
import { OnboardingContext } from "@/context/onboarding";
import {
  clearDraft,
  clearTokens,
  getDraft,
  getHasProfile,
  saveDraft,
  saveHasProfile,
} from "@/lib/token-storage";
import { Href, router, Stack, usePathname } from "expo-router";
import { useEffect, useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import Animated from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function SetProfileScreen() {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();

  const [location, setLocation] = useState("");
  const [state, setState] = useState("");
  const [nickname, setNickname] = useState("");
  const [hobby, setHobby] = useState("");
  const [isDraftLoaded, setIsDraftLoaded] = useState(false);

  useEffect(() => {
    getHasProfile()
      .then((hasProfile) => {
        if (hasProfile) router.replace("/");
      })
      .catch((err) => console.warn(err));
  }, []);

  useEffect(() => {
    getDraft()
      .then((draft) => {
        if (!draft) return;
        setState((prev) => prev || (draft.state ?? ""));
        setLocation((prev) => prev || (draft.location ?? ""));
        setNickname((prev) => prev || (draft.nickname ?? ""));
        setHobby((prev) => prev || (draft.hobby ?? ""));
      })
      .catch((err) => console.warn(err))
      .finally(() => setIsDraftLoaded(true));
  }, []);

  useEffect(() => {
    if (!isDraftLoaded) return;
    saveDraft({ state, location, nickname, hobby });
  }, [isDraftLoaded, state, location, nickname, hobby]);

  const steps: Record<string, { step: number; isFilled: boolean; next: Href }> =
    {
      "/location": {
        step: 1,
        isFilled: !!CITIES[state]?.includes(location),
        next: "/nickname",
      },
      "/nickname": { step: 2, isFilled: !!nickname.trim(), next: "/hobby" },
      "/hobby": { step: 3, isFilled: Object.keys(HOBBIES).includes(hobby), next: "/" },
    } as const;
  const current = steps[pathname] ?? steps["/location"];

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleNext = async () => {
    if (current.step !== 3) {
      router.push(current.next);
      return;
    }
    setIsSubmitting(true);
    setError("");
    try {
      await saveProfile({
        state,
        location,
        nickname: nickname.trim(),
        hobby: hobby.toUpperCase() as Hobby,
      });
      await clearDraft();
      await saveHasProfile(true);
      router.replace(current.next);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        router.replace("/(auth)/signin");
        return;
      }
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    if (current.step === 1) {
      clearTokens();
    }
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.replace(
      current.step === 1 ? "/(auth)/signin" : "/(onboarding)/location",
    );
  };

  return (
    <OnboardingContext.Provider
      value={{
        location,
        setLocation,
        state,
        setState,
        nickname,
        setNickname,
        hobby,
        setHobby,
      }}
    >
      <View style={styles.screen}>
        <View style={styles.content}>
          <View style={styles.wrapTop}>
            <View>
              <View style={[styles.topBanner, { paddingTop: insets.top + 12 }]}>
                <Pressable
                  style={styles.btnBack}
                  hitSlop={12}
                  accessibilityRole="button"
                  accessibilityLabel="Back"
                  onPress={handleBack}
                >
                  <Image source={require("@/assets/images/arrow.png")} />
                </Pressable>
              </View>
              <View style={styles.track}>
                <Animated.View
                  style={[
                    styles.fill,
                    {
                      width: `${(current.step / 3) * 100}%`,
                      transitionProperty: "width",
                      transitionDuration: 300,
                    },
                  ]}
                ></Animated.View>
              </View>
            </View>
            <View style={styles.body}>
              <Stack
                screenOptions={{
                  headerShown: false,
                  contentStyle: { backgroundColor: "#FFFFFF" },
                  animation: "fade",
                }}
              />
            </View>
          </View>
          {!!error && <Text style={styles.error}>{error}</Text>}
          <Pressable
            style={({ pressed }) => [
              styles.btnLogin,
              (!current.isFilled || isSubmitting) && styles.disabled,
              pressed && styles.pressed,
            ]}
            disabled={!current.isFilled || isSubmitting}
            onPress={handleNext}
          >
            <Text
              style={[styles.btnText, !current.isFilled && styles.disabledText]}
            >
              Next
            </Text>
          </Pressable>
        </View>
      </View>
    </OnboardingContext.Provider>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingBottom: 24,
  },
  content: {
    flex: 1,
    gap: 24,
    alignSelf: "stretch",
  },
  topBanner: {
    height: 220,
    alignSelf: "stretch",
    backgroundColor: "#AADFFF",
    paddingHorizontal: 16,
  },
  btnBack: {
    alignSelf: "flex-start",
  },
  wrapTop: {
    flex: 1,
    gap: 24,
    alignSelf: "stretch",
  },
  body: {
    flex: 1,
    paddingHorizontal: 20,
  },
  track: {
    height: 4,
    alignSelf: "stretch",
    alignItems: "flex-start",
    justifyContent: "center",
    backgroundColor: "#D9D9D9",
  },
  fill: {
    height: "100%",
    width: "33.33%",
    backgroundColor: Colors.primary[500],
  },
  btnLogin: {
    backgroundColor: Colors.primary[500],
    paddingHorizontal: 12,
    paddingVertical: 16,
    alignSelf: "stretch",
    marginHorizontal: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  btnText: {
    color: "#444",
    fontFamily: Fonts.semiBold,
    fontSize: 16,
  },
  disabled: {
    backgroundColor: "#eeeeee",
  },
  error: {
    color: "#FF6435",
    fontFamily: Fonts.medium,
    fontSize: 12,
    marginHorizontal: 24,
    marginBottom: -12,
  },
  disabledText: {
    color: "#999999",
  },
  pressed: {
    opacity: 0.7,
  },
});
