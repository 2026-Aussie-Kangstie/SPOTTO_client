import { resetPassword, sendResetCode, verifyResetCode } from "@/api/auth";
import { CodeInput } from "@/components/common/code-input";
import { InputField } from "@/components/common/input-field";
import { PrimaryButton } from "@/components/common/primary-button";
import { Colors, Fonts } from "@/constants/theme";
import { validatePassword } from "@/lib/password";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Step = "email" | "code" | "password";

const CODE_LENGTH = 6;
const CODE_SECONDS = 10 * 60;

function formatTimer(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(seconds % 60).padStart(2, "0")}`;
}

function messageOf(err: unknown, fallback: string) {
  return err instanceof Error ? err.message : fallback;
}

export default function ResetPasswordScreen() {
  const insets = useSafeAreaInsets();
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(CODE_SECONDS);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (step !== "code") return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => Math.max(prev - 1, 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [step]);

  const goBack = () => {
    setError("");
    if (step === "password") {
      setStep("code");
      return;
    }
    if (step === "code") {
      setCode("");
      setStep("email");
      return;
    }
    if (router.canGoBack()) router.back();
    else router.replace("/(auth)/signin");
  };

  const requestCode = async () => {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await sendResetCode(email.trim());
      setCode("");
      setSecondsLeft(CODE_SECONDS);
      setStep("code");
    } catch (err) {
      setError(messageOf(err, "Could not send the code."));
    } finally {
      setBusy(false);
    }
  };

  const submitCode = async () => {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await verifyResetCode(email.trim(), code);
      setStep("password");
    } catch (err) {
      setError(messageOf(err, "Invalid or expired code."));
    } finally {
      setBusy(false);
    }
  };

  const submitPassword = async () => {
    if (busy) return;
    const problem = validatePassword(password, confirm);
    if (problem) {
      setError(problem);
      return;
    }
    setBusy(true);
    setError("");
    try {
      await resetPassword(email.trim(), code, password);
      router.replace("/(auth)/signin");
    } catch (err) {
      setError(messageOf(err, "Could not reset the password."));
    } finally {
      setBusy(false);
    }
  };

  const title = step === "password" ? "Change\nPassword" : "Security\ncode";
  const note =
    step === "email"
      ? "Enter your email"
      : "Please enter the Security code\nsent to your email.";

  const button =
    step === "email"
      ? {
          label: "Get Security code",
          disabled: !email.trim() || busy,
          onPress: requestCode,
        }
      : step === "code"
        ? {
            label: "Certification",
            disabled: code.length !== CODE_LENGTH || busy,
            onPress: submitCode,
          }
        : {
            label: "Certification",
            disabled: !password || !confirm || busy,
            onPress: submitPassword,
          };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Pressable
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Back"
          onPress={goBack}
        >
          <Image
            source={require("@/assets/icon/icon-back-20.svg")}
            style={styles.back}
          />
        </Pressable>
      </View>
      <View style={styles.body}>
        <View style={styles.wrapText}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.note}>{note}</Text>
        </View>
        {step === "email" && (
          <InputField
            label="e.mail"
            placeholder="Typing Your email"
            value={email}
            setter={setEmail}
            variant="inset"
            error={error}
          />
        )}
        {step === "code" && (
          <View style={styles.wrapCode}>
            <CodeInput value={code} onChange={setCode} length={CODE_LENGTH} />
            <View style={styles.codeFooter}>
              <Text style={styles.timer}>{formatTimer(secondsLeft)}</Text>
              <Pressable hitSlop={12} onPress={requestCode}>
                <Text style={styles.resend}>Resend</Text>
              </Pressable>
            </View>
            {!!error && <Text style={styles.error}>{error}</Text>}
          </View>
        )}
        {step === "password" && (
          <View style={styles.wrapPassword}>
            <InputField
              label="Password"
              placeholder="**********"
              value={password}
              setter={setPassword}
              note="Use a combination of uppercase, lowercase letters, numbers, and special characters."
              secure
            />
            <InputField
              label="Test Password"
              placeholder="**********"
              value={confirm}
              setter={setConfirm}
              secure
              error={error}
            />
          </View>
        )}
      </View>
      <PrimaryButton
        label={button.label}
        disabled={button.disabled}
        onPress={button.onPress}
        style={[styles.button, { marginBottom: Math.max(insets.bottom, 24) }]}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    gap: 24,
    backgroundColor: "#FFFFFF",
  },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 17,
    borderBottomWidth: 1,
    borderBottomColor: "#D9D9D9",
    backgroundColor: "#FFF",
  },
  back: {
    width: 20,
    height: 20,
  },
  body: {
    flex: 1,
    gap: 32,
    paddingHorizontal: 20,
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
  note: {
    color: "#444",
    fontFamily: Fonts.regular,
    fontSize: 16,
  },
  wrapCode: {
    alignSelf: "stretch",
    gap: 8,
  },
  codeFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  timer: {
    color: "#FF6435",
    fontFamily: Fonts.regular,
    fontSize: 16,
  },
  resend: {
    color: "#0090E9",
    fontFamily: Fonts.regular,
    fontSize: 16,
  },
  error: {
    color: "#FF6435",
    fontFamily: Fonts.medium,
    fontSize: 12,
  },
  wrapPassword: {
    alignSelf: "stretch",
    gap: 12,
  },
  button: {
    marginHorizontal: 20,
  },
});
