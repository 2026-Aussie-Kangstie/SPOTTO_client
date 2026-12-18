import { googleLogin, login } from "@/api/auth";
import { InputField } from "@/components/common/input-field";
import { Colors, Fonts } from "@/constants/theme";
import { useGoogleLogin } from "@/hooks/use-google-login";
import { Image } from "expo-image";
import { Link, router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function SigninScreen() {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const insets = useSafeAreaInsets();
  const isFilled = !!(id && password);
  const { isReady, getGoogleIdToken } = useGoogleLogin();

  const handleLogin = async () => {
    try {
      setError("");
      const { hasProfile } = await login(id, password);
      setId("");
      setPassword("");
      router.push(hasProfile ? "/" : "/(onboarding)/location");
    } catch (err) {
      console.warn(err);
      setError(err instanceof Error ? err.message : "Login failed");
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setError("");
      const idToken = await getGoogleIdToken();
      if (!idToken) return;
      const { hasProfile } = await googleLogin(idToken);
      router.push(hasProfile ? "/" : "/(onboarding)/location");
    } catch (err) {
      console.warn(err);
      setError(err instanceof Error ? err.message : "Google login failed");
    }
  };

  return (
    <ScrollView
      style={[
        styles.screen,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
      <View style={styles.wrap}>
        <View style={[styles.topBanner, { height: 220 }]}></View>
        <View style={styles.wrapBottom}>
          <View style={styles.signinInput}>
            <View style={styles.wrapText}>
              <Text style={styles.title}>Sign in</Text>
              <Text style={styles.titleNote}>Log in and enjoy Spotto</Text>
            </View>
            <View style={styles.wrapInput}>
              <InputField
                label="ID"
                value={id}
                setter={setId}
                placeholder="Fred Nurk"
                variant="inset"
              />
              <InputField
                label="Password"
                value={password}
                setter={setPassword}
                placeholder="*********"
                variant="inset"
                secure={true}
                error={error}
              />
            </View>
          </View>
          <View style={styles.loginWrap}>
            <View style={styles.btnWrap}>
              <View style={styles.btnLoginWrap}>
                <Pressable
                  style={({ pressed }) => [
                    styles.btnLogin,
                    !isFilled && styles.disabled,
                    pressed && styles.pressed,
                  ]}
                  disabled={!isFilled}
                  onPress={handleLogin}
                >
                  <Text
                    style={[styles.btnText, !isFilled && styles.disabledText]}
                  >
                    Log in
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => router.push("/(auth)/signup")}
                  style={({ pressed }) => [
                    styles.btnSignup,
                    pressed && styles.pressed,
                  ]}
                >
                  <Text style={styles.btnSignupText}>sign up</Text>
                </Pressable>
              </View>
              <Text style={styles.text}>
                Forgot your password?{" "}
                <Link href={"/(auth)/reset-password"} style={styles.linkText}>
                  Reset password
                </Link>
              </Text>
            </View>
            <Text
              style={{
                color: "#666",
                fontFamily: Fonts.medium,
                fontSize: 16,
              }}
            >
              or
            </Text>
            <Pressable
              style={({ pressed }) => [
                styles.googleLoginBtn,
                pressed && styles.pressed,
              ]}
              disabled={!isReady}
              onPress={handleGoogleLogin}
            >
              <Image
                source={require("@/assets/images/google-icon.svg")}
                style={styles.googleIcon}
                contentFit="contain"
              />
              <Text style={styles.googleLoginText}>Log in to Google</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "white",
  },
  wrap: {
    gap: 24,
  },
  topBanner: {
    backgroundColor: "#AADFFF",
    alignSelf: "stretch",
  },
  wrapBottom: {
    alignItems: "flex-start",
    gap: 64,
    paddingHorizontal: 24,
  },
  signinInput: {
    gap: 32,
    alignItems: "flex-start",
    alignSelf: "stretch",
  },
  wrapText: {
    alignItems: "flex-start",
    gap: 9,
    alignSelf: "stretch",
  },
  title: {
    color: Colors.primary[500],
    fontFamily: Fonts.semiBold,
    fontSize: 32,
  },
  titleNote: {
    color: "#444",
    fontFamily: Fonts.regular,
    fontSize: 16,
  },
  wrapInput: {
    alignItems: "flex-start",
    gap: 24,
    alignSelf: "stretch",
  },
  btnLoginWrap: {
    gap: 12,
    alignItems: "center",
    alignSelf: "stretch",
  },
  btnLogin: {
    backgroundColor: Colors.primary[500],
    paddingHorizontal: 12,
    paddingVertical: 16,
    alignSelf: "stretch",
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
  disabledText: {
    color: "#999999",
  },
  pressed: {
    opacity: 0.7,
  },
  text: {
    fontSize: 16,
    fontFamily: Fonts.regular,
    color: "#999",
  },
  linkText: {
    fontSize: 16,
    fontFamily: Fonts.regular,
    color: "#0090E9",
  },
  loginWrap: {
    alignItems: "center",
    alignSelf: "stretch",
    gap: 13,
  },
  googleLoginBtn: {
    padding: 12,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "stretch",
    borderWidth: 1,
    borderColor: "#D9D9D9",
    borderRadius: 12,
    flexDirection: "row",
  },
  googleIcon: {
    position: "absolute",
    left: 12,
    width: 20,
    height: 20,
  },
  googleLoginText: {
    color: "#444",
    fontFamily: Fonts.semiBold,
    fontSize: 16,
  },
  btnSignup: {
    paddingHorizontal: 12,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: "#E7E7E7",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "stretch",
  },
  btnSignupText: {
    color: Colors.primary[500],
    fontFamily: Fonts.semiBold,
    fontSize: 16,
  },
  btnWrap: {
    alignSelf: "stretch",
    alignItems: "center",
    gap: 24,
  },
});
