import { Colors, Fonts } from "@/constants/theme";
import { useState } from "react";
import {
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TextStyle,
  View,
} from "react-native";

interface InputFieldProps {
  label: string;
  placeholder: string;
  value: string;
  setter: (text: string) => void;
  note?: string;
  noteStyle?: StyleProp<TextStyle>;
  error?: string;
  secure?: boolean;
  disabled?: boolean;
  /** stacked: 라벨이 입력창 위 (회원가입) / inset: 라벨이 테두리 안 (로그인) */
  variant?: "stacked" | "inset";
  onFocus?: () => void;
  onBlur?: () => void;
  onPressIn?: () => void;
}

export function InputField({
  label,
  placeholder,
  value,
  setter,
  note,
  noteStyle,
  error,
  secure = false,
  disabled = false,
  variant = "stacked",
  onFocus,
  onBlur,
  onPressIn,
}: InputFieldProps) {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = () => {
    setIsFocused(true);
    onFocus?.();
  };

  const handleBlur = () => {
    setIsFocused(false);
    onBlur?.();
  };

  const input = (
    <TextInput
      style={[
        variant === "stacked" ? styles.stackedInput : styles.insetInput,
        variant === "stacked" && isFocused && styles.focused,
        disabled && styles.disabled,
      ]}
      editable={!disabled}
      focusable={!disabled}
      placeholder={placeholder}
      placeholderTextColor="#AAA"
      accessibilityLabel={label}
      value={value}
      onChangeText={setter}
      autoCapitalize="none"
      secureTextEntry={secure}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onPressIn={onPressIn}
    />
  );

  if (variant === "inset") {
    return (
      <View style={styles.inputNoticeWrap}>
        <View style={[styles.insetBox, isFocused && styles.focused]}>
          <Text style={styles.insetLabel}>{label}</Text>
          {input}
        </View>
        {error ? <Text style={styles.insetError}>{error}</Text> : null}
      </View>
    );
  }

  return (
    <View style={styles.stacked}>
      <Text style={styles.stackedLabel}>{label}</Text>
      <View style={styles.inputNoticeWrap}>
        {input}
        {note ? <Text style={[styles.notice, noteStyle]}>{note}</Text> : null}
        {error ? <Text style={styles.error}>{error}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // stacked
  stacked: {
    alignSelf: "stretch",
    gap: 8,
  },
  stackedLabel: {
    color: "#444",
    fontFamily: Fonts.medium,
    fontSize: 14,
  },
  inputNoticeWrap: {
    alignSelf: "stretch",
    gap: 4,
  },
  stackedInput: {
    alignSelf: "stretch",
    padding: 12,
    borderWidth: 1,
    borderColor: "#D9D9D9",
    borderRadius: 12,
    backgroundColor: "#FFF",
    outlineStyle: "solid",
    outlineWidth: 0,
    fontFamily: Fonts.dosisMedium,
    fontSize: 16,
    includeFontPadding: false,
  },
  notice: {
    color: "#999",
    fontFamily: Fonts.regular,
    fontSize: 12,
  },
  error: {
    color: "#FF6435",
    fontFamily: Fonts.medium,
    fontSize: 12,
  },

  focused: {
    borderColor: Colors.primary[500],
  },

  disabled: {
    backgroundColor: "#F5F5F5",
    color: "#AAA",
    pointerEvents: "none",
  },

  // inset
  insetBox: {
    alignSelf: "stretch",
    padding: 12,
    gap: 8,
    borderWidth: 1,
    borderColor: "#D9D9D9",
    borderRadius: 12,
  },
  insetError: {
    color: "#FF6435",
    fontFamily: Fonts.dosisMedium,
    fontSize: 14,
  },
  insetLabel: {
    color: "#999",
    fontFamily: Fonts.dosisMedium,
    fontSize: 12,
  },
  insetInput: {
    alignSelf: "stretch",
    outlineStyle: "solid",
    outlineWidth: 0,
    padding: 0,
    color: "#000000",
    fontFamily: Fonts.dosisMedium,
    fontSize: 16,
    includeFontPadding: false,
  },
});
