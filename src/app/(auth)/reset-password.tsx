import { InputField } from "@/components/common/input-field";
import { PrimaryButton } from "@/components/common/primary-button";
import { Colors, Fonts } from "@/constants/theme";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ResetPasswordScreen() {
  const [email, setEmail] = useState("");
  const insets = useSafeAreaInsets();
  const isFilled = !!email.trim();

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.replace("/(auth)/signin");
  };

  return (
    <KeyboardAvoidingView
      style={[
        styles.screen,
        { paddingTop: insets.top, paddingBottom: insets.bottom + 24 },
      ]}
      behavior={Platform.OS === "ios" ? "position" : undefined}
      contentContainerStyle={styles.keyboardContent}
    >
      <View style={styles.header}>
        <Pressable
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Back"
          onPress={handleBack}
        >
          <Image
            source={require("@/assets/images/arrow_yellow.svg")}
            style={styles.arrow}
            contentFit="contain"
          />
        </Pressable>
      </View>
      <View style={styles.body}>
        <View style={styles.wrapText}>
          <Text style={styles.title}>Reset password</Text>
          <Text style={styles.note}>Please enter your email</Text>
        </View>
        <View style={styles.wrapInput}>
          <InputField
            label="Email"
            placeholder="Typing your email"
            value={email}
            setter={setEmail}
            variant="inset"
          />
        </View>
      </View>
      <PrimaryButton label="Next" disabled={!isFilled} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    gap: 24,
  },
  keyboardContent: {
    flex: 1,
    gap: 24,
  },
  arrow: {
    width: 20,
    height: 20,
  },
  body: {
    flex: 1,
    gap: 32,
    paddingHorizontal: 24,
  },
  wrapText: {
    alignItems: "flex-start",
    gap: 9,
  },
  wrapInput: {
    alignSelf: "stretch",
    gap: 16,
  },
  title: {
    color: Colors.primary[500],
    fontFamily: Fonts.semiBold,
    fontSize: 32,
  },
  note: {
    color: "#444",
    fontFamily: Fonts.regular,
    fontSize: 16,
  },
  header: {
    alignItems: 'flex-start',
    padding: 16,
    alignSelf: 'stretch',
  }
});
