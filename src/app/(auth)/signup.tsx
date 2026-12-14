import { Colors, Fonts } from "@/constants/theme";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface TextInputProps {
  label: string;
  placeholder: string;
  value: string;
  setter: (text: string) => void;
  note?: string;
  secure?: boolean;
  error?: string;
}
function InputField({
  label,
  value,
  placeholder,
  setter,
  note,
  secure = false,
  error,
}: TextInputProps) {
  return (
    <View style={styles.wrapInput}>
      <Text style={styles.inputLabel}>{label}</Text>
      <View style={styles.inputNoticeWrap}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={"#666"}
          accessibilityLabel={label}
          value={value}
          onChangeText={setter}
          autoCapitalize="none"
          secureTextEntry={secure}
        />
        {!note ? null : <Text style={styles.notice}>{note}</Text>}
        {!error ? null : <Text style={styles.error}>{error}</Text>}
      </View>
    </View>
  );
}

export default function SignupScreen() {
  const [id, setId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [testPassword, setTestPassword] = useState("");
  const [error, setError] = useState("");

  const insets = useSafeAreaInsets();

  const isFilled = !!(id && email && password && testPassword);

  const handleSubmit = async () => {
    try {
      if (password !== testPassword) {
        setError("The passwords do not match.");
        return;
      }
      setError("");
    } catch (err) {
      console.error();
    }
  };

  return (
    <ScrollView style={styles.screen}>
      <View style={styles.wrap}>
        <View style={styles.wrapTop}>
          <View style={[styles.topBanner, { height: 220 + insets.top }]}></View>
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
                  "Use a combination of uppercase, lowercase letters, and specialcharacters."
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
  wrapInput: {
    alignItems: "flex-start",
    gap: 8,
    alignSelf: "stretch",
  },
  inputLabel: {
    fontFamily: Fonts.medium,
    fontSize: 14,
    color: "#444",
  },
  input: {
    padding: 12,
    alignItems: "center",
    fontFamily: Fonts.medium,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#D9D9D9",
    borderRadius: 12,
    backgroundColor: "#FFF",
    alignSelf: "stretch",
  },
  wrapInputPassword: {
    alignItems: "flex-start",
    gap: 16,
    alignSelf: "stretch",
  },
  notice: {
    color: "#999",
    fontFamily: Fonts.regular,
    fontSize: 12,
  },
  inputNoticeWrap: {
    alignItems: "flex-start",
    gap: 4,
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
  error: {
    color: '#FF6435',
    fontFamily: Fonts.medium,
    fontSize: 12,
  }
});
