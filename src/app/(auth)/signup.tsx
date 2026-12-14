import { Colors, Fonts } from "@/constants/theme";
import { useState } from "react";
import { StyleSheet, Text, TextInput, View, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface TextInputProps {
  label: string;
  placeholder: string;
  value: string;
  setter: (text: string) => void;
  note: string | null;
}
function InputField({
  label,
  value,
  placeholder,
  setter,
  note,
}: TextInputProps) {
  return (
    <View style={styles.wrapInput}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={"#666"}
        accessibilityLabel={label}
        value={value}
        onChangeText={setter}
        autoCapitalize="none"
      />
      {!note ? null : <Text style={styles.notice}>{note}</Text>}
    </View>
  );
}

export default function SignupScreen() {
  const [id, setId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [testPassword, setTestPassword] = useState("");

  const insets = useSafeAreaInsets();

  return (
    <ScrollView style={styles.screen}>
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
            placeholder="Cho Seyeon"
            value={id}
            setter={setId}
            note={null}
          />
          <InputField
            label="email"
            placeholder="d2514@e-mirim.hs.kr"
            value={email}
            setter={setEmail}
            note={null}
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
            />
            <InputField
              label="Test Password"
              placeholder="**********"
              value={testPassword}
              setter={setTestPassword}
              note={null}
            />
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
  wrapTop: {
    alignItems: "center",
    gap: 24,
    alignSelf: "stretch",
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
});
