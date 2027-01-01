import { ApiError } from "@/api/client";
import { issuePlate } from "@/api/users";
import { saveHasPlate } from "@/lib/token-storage";
import { PrimaryButton } from "@/components/common/primary-button";
import { Colors, Fonts } from "@/constants/theme";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import Animated from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const plateAppear = {
  from: { transform: [{ translateY: 154 }, { scale: 0.5 }] },
  to: { transform: [{ translateY: 0 }, { scale: 1 }] },
};

export default function PlateScreen() {
  const insets = useSafeAreaInsets();
  const [plate, setPlate] = useState<string[] | null>(null);
  const [error, setError] = useState("");
  const hasRequested = useRef(false);

  useEffect(() => {
    if (hasRequested.current) return;
    hasRequested.current = true;

    issuePlate()
      .then(async ({ plateNumber }) => {
        setPlate(plateNumber.split("-"));
        await saveHasPlate(true);
      })
      .catch(async (e) => {
        if (e instanceof ApiError && e.status === 401) {
          router.replace("/(auth)/signin");
          return;
        }
        if (e instanceof ApiError && e.status === 409) {
          await saveHasPlate(true);
          router.replace("/");
          return;
        }
        setError(e instanceof Error ? e.message : "Couldn't issue your plate.");
      });
  }, []);

  const handlesubmit = () => {
    router.replace("/map");
  };

  const handleBack = () => {
    if (router.canGoBack()) router.back();
  };

  return (
    <View
      style={[
        styles.screen,
        { paddingTop: insets.top, paddingBottom: insets.bottom + 24 },
      ]}
    >
      <View style={styles.plateArea} pointerEvents="none">
        {plate && (
          <Animated.View
            style={[
              styles.plate,
              {
                animationName: plateAppear,
                animationDuration: 1000,
                animationDelay: 100,
                animationTimingFunction: "ease-in-out",
                animationFillMode: "both",
              },
            ]}
          >
            <Image
              source={require("@/assets/images/plate-frame.png")}
              style={styles.plateFrame}
            />
            <View style={styles.plateInner}>
              {plate.map((part, index) => (
                <Text key={index} style={styles.plateText}>
                  {part}
                </Text>
              ))}
            </View>
          </Animated.View>
        )}
        {!!error && <Text style={styles.error}>{error}</Text>}
      </View>

      <View style={styles.header}>
        <Pressable
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Back"
          onPress={handleBack}
        >
          <Image source={require("@/assets/images/arrow.png")} />
        </Pressable>
      </View>

      <View style={styles.wrapText}>
        <Text style={styles.title}>Welcome</Text>
        <Text style={styles.note}>Everything&apos;s ready. Let&apos;s start Spotto!</Text>
      </View>

      <PrimaryButton
        label="Let's Spotto"
        onPress={handlesubmit}
        disabled={!plate}
        style={styles.btnNext}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundImage:
      "linear-gradient(180deg, #FFFFFF 0%, rgba(255, 201, 53, 0.5) 100%)",
  },
  header: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: "flex-start",
  },
  wrapText: {
    flex: 1,
    marginTop: 144,
    paddingHorizontal: 20,
    alignItems: "center",
    gap: 12,
  },
  title: {
    color: Colors.primary[500],
    fontFamily: Fonts.dosisSemiBold,
    fontSize: 32,
    lineHeight: 40,
    textAlign: "center",
  },
  note: {
    color: "#444",
    fontFamily: Fonts.regular,
    fontSize: 16,
    textAlign: "center",
  },
  plateArea: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  plate: {
    width: 260,
    height: 90,
    justifyContent: "center",
  },
  plateFrame: {
    position: "absolute",
    width: 260,
    height: 90,
  },
  plateInner: {
    paddingHorizontal: 40,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  plateText: {
    color: Colors.primary[900],
    fontFamily: Fonts.dosisBold,
    fontSize: 48,
    includeFontPadding: false,
    transform: [{ translateY: -2 }],
  },
  error: {
    color: "#FF6435",
    fontFamily: Fonts.medium,
    fontSize: 12,
    textAlign: "center",
    paddingHorizontal: 20,
  },
  btnNext: {
    marginHorizontal: 20,
  },
});
