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

const MAX_RESULTS = 50;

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
  const startsWith: string[] = [];
  const includes: string[] = [];
  for (const option of options) {
    const lower = option.toLowerCase();
    if (lower.startsWith(keyword)) startsWith.push(option);
    else if (lower.includes(keyword)) includes.push(option);
    if (startsWith.length > MAX_RESULTS) break;
  }
  const hasMore = startsWith.length + includes.length > MAX_RESULTS;
  const matches = [...startsWith, ...includes].slice(0, MAX_RESULTS);

  const handleChange = (text: string) => {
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
        <View
          style={[styles.list, Platform.OS === "web" && styles.listFloating]}
          {...keepFocusOnWeb}
        >
          <ScrollView keyboardShouldPersistTaps="handled" nestedScrollEnabled>
            {matches.map((option, index) => (
              <Pressable
                key={option}
                style={({ pressed }) => [
                  styles.option,
                  index === 0 && styles.optionFirst,
                  pressed && styles.pressed,
                ]}
                accessibilityRole="button"
                onPress={() => handleSelect(option)}
              >
                <Text style={styles.optionText}>{option}</Text>
              </Pressable>
            ))}
            {hasMore && (
              <Text style={styles.empty}>Keep typing to see more</Text>
            )}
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
    marginTop: 4,
    maxHeight: 176,
    borderWidth: 1,
    borderColor: "#D9D9D9",
    borderRadius: 12,
    backgroundColor: "#FFF",
    overflow: "hidden",
  },
  listFloating: {
    position: "absolute",
    top: "100%",
    left: 0,
    right: 0,
  },
  option: {
    padding: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#D9D9D9",
  },
  optionFirst: {
    backgroundColor: "#FAFAFA",
  },
  optionText: {
    color: "#666",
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
