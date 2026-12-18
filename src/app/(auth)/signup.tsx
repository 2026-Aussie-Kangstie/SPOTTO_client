import { checkId, signup } from "@/api/auth";
import { InputField } from "@/components/common/input-field";
import { Colors, Fonts } from "@/constants/theme";
import { router } from "expo-router";
import { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const MIN_ID_LENGTH = 4;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 64;
const PASSWORD_RULES = [/[A-Z]/, /[a-z]/, /[0-9]/, /[^A-Za-z0-9\s]/];

export default function SignupScreen() {
  const [id, setId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [testPassword, setTestPassword] = useState("");
  const [error, setError] = useState("");
  const [idError, setIdError] = useState("");

  const insets = useSafeAreaInsets();

  const isFilled = !!(id && email && password && testPassword);

  const handleSubmit = async () => {
    try {
      setError("");
      setIdError("");
      if (id.length < MIN_ID_LENGTH) {
        setIdError(`ID must be at least ${MIN_ID_LENGTH} characters.`);
        return;
      }
      if (
        password.length < MIN_PASSWORD_LENGTH ||
        password.length > MAX_PASSWORD_LENGTH
      ) {
        setError(
          `Password must be ${MIN_PASSWORD_LENGTH}-${MAX_PASSWORD_LENGTH} characters.`,
        );
        return;
      }
      if (!PASSWORD_RULES.every((rule) => rule.test(password))) {
        setError(
          "Password must include uppercase, lowercase letters, numbers, and special characters.",
        );
        return;
      }
      if (password !== testPassword) {
        setError("The passwords do not match.");
        return;
      }
      const { available } = await checkId(id);
      if (!available) {
        setIdError("This ID is already taken.");
        return;
      }
      await signup(id, email, password);
      router.replace("/(auth)/signin");
    } catch (err) {
      console.warn(err);
      setError(err instanceof Error ? err.message : "Sign up failed.");
    }
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{ paddingBottom: insets.bottom }}
    >
      <View style={styles.wrap}>
        <View style={styles.wrapTop}>
          <View style={[styles.topBanner, { height: 195 }]}>
            <Pressable onPress={() => router.back()}>
              <Image source={require("@/assets/images/arrow.png")}></Image>
            </Pressable>
          </View>
          <View style={styles.signupInput}>
            <View style={styles.wrapText}>
              <Text style={styles.title}>Sign up</Text>
              <Text style={styles.titleNote}>
                Please enter your email and password.
              </Text>
            </View>
            <InputField
              label="ID"
              placeholder="Fred Nurk"
              value={id}
              setter={setId}
              error={idError}
            />
            <InputField
              label="email"
              placeholder="@gmail.com"
              value={email}
              setter={setEmail}
            />
            <View style={styles.wrapInputPassword}>
              <InputField
                label="Password"
                placeholder="**********"
                value={password}
                setter={setPassword}
                note={
                  "Use a combination of uppercase, lowercase letters, numbers, and special characters."
                }
                secure={true}
              />
              <InputField
                label="Test Password"
                placeholder="**********"
                value={testPassword}
                setter={setTestPassword}
                secure={true}
                error={error}
              />
            </View>
          </View>
        </View>
        <Pressable
          style={({ pressed }) => [
            styles.btnLogin,
            !isFilled && styles.disabled,
            pressed && styles.pressed,
          ]}
          disabled={!isFilled}
          onPress={handleSubmit}
        >
          <Text style={[styles.btnText, !isFilled && styles.disabledText]}>
            Next
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "white",
    paddingBottom: 24,
  },
  wrap: {
    alignItems: "center",
    gap: 64,
    alignSelf: "stretch",
  },
  wrapTop: {
    gap: 24,
  },
  topBanner: {
    backgroundColor: "#AADFFF",
    alignSelf: "stretch",
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  signupInput: {
    alignSelf: "stretch",
    paddingHorizontal: 24,
    gap: 32,
  },
  wrapText: {
    alignItems: "flex-start",
    gap: 9,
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
  wrapInputPassword: {
    alignItems: "flex-start",
    gap: 16,
    alignSelf: "stretch",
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
  disabledText: {
    color: "#999999",
  },
  pressed: {
    opacity: 0.7,
  },
});
