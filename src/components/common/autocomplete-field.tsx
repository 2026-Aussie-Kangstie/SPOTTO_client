import { InputField } from "@/components/common/input-field";
import { Fonts } from "@/constants/theme";
import { useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

interface AutocompleteFieldProps {
  label: string;
  placeholder: string;
  value: string;
  setter: (text: string) => void;
  options: readonly string[];
  disabled?: boolean;
  error?: string;
}

const keepFocusOnWeb =
  Platform.OS === "web"
    ? { onMouseDown: (e: { preventDefault: () => void }) => e.preventDefault() }
    : {};

export function AutocompleteField({
  label,
  placeholder,
  value,
  setter,
  options,
  disabled = false,
  error,
}: AutocompleteFieldProps) {
  const [isOpen, setIsOpen] = useState(false);

  const keyword = value.trim().toLowerCase();
  const matches = options.filter((o) => o.toLowerCase().includes(keyword));

  const handleChange = (text: string) => {
    // "victoria"처럼 대소문자만 다르면 목록에 있는 이름으로 맞춘다.
    const exact = options.find((o) => o.toLowerCase() === text.toLowerCase());
    setter(exact ?? text);
    setIsOpen(true);
  };

  const handleSelect = (option: string) => {
    setter(option);
    setIsOpen(false);
  };

  return (
    <View style={[styles.wrap, isOpen && styles.wrapOpen]}>
      <InputField
        label={label}
        placeholder={placeholder}
        value={value}
        setter={handleChange}
        disabled={disabled}
        error={error}
        onFocus={() => setIsOpen(true)}
        onBlur={() => setIsOpen(false)}
      />
      {isOpen && !disabled && (
        <View style={styles.list} {...keepFocusOnWeb}>
          <ScrollView keyboardShouldPersistTaps="handled" nestedScrollEnabled>
            {matches.map((option) => (
              <Pressable
                key={option}
                style={({ pressed }) => [
                  styles.option,
                  pressed && styles.pressed,
                ]}
                accessibilityRole="button"
                onPress={() => handleSelect(option)}
              >
                <Text style={styles.optionText}>{option}</Text>
              </Pressable>
            ))}
            {matches.length === 0 && (
              <Text style={styles.empty}>No results</Text>
            )}
          </ScrollView>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignSelf: "stretch",
  },
  wrapOpen: {
    zIndex: 1,
  },
  list: {
    position: "absolute",
    top: "100%",
    left: 0,
    right: 0,
    marginTop: 4,
    maxHeight: 176,
    borderWidth: 1,
    borderColor: "#D9D9D9",
    borderRadius: 12,
    backgroundColor: "#FFF",
    overflow: "hidden",
  },
  option: {
    padding: 12,
  },
  optionText: {
    color: "#444",
    fontFamily: Fonts.medium,
    fontSize: 16,
  },
  empty: {
    padding: 12,
    color: "#999",
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
  pressed: {
    backgroundColor: "#eeeeee",
  },
});
