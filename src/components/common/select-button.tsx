import { Colors, Fonts } from "@/constants/theme";
import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";
interface SelectButtonProps {
  label: string;
  description?: string;
  selected: boolean;
  onPress: () => void;
}

export function SelectButton({
  label,
  description,
  selected,
  onPress,
}: SelectButtonProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        selected && styles.selected,
        pressed && styles.pressed,
      ]}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
    >
      <View style={styles.textWrap}>
        <Text style={[styles.text, selected && styles.selectedText]}>
          {label}
        </Text>
        {!!description && (
          <Text style={[styles.description, selected && styles.selectedText]}>
            {description}
          </Text>
        )}
      </View>
      <View style={styles.iconWrap}>
        <Image
          source={require("@/assets/icon/SPORT.svg")}
          style={styles.icon}
          contentFit="contain"
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignSelf: "stretch",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#D9D9D9",
    borderRadius: 12,
    backgroundColor: "#FFF",
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  icon: {
    width: 112.5,
    height: 40.3,
  },
  selected: {
    borderColor: Colors.primary[500],
    backgroundColor: Colors.primary[300],
  },
  pressed: {
    opacity: 0.7,
  },
  textWrap: {
    alignItems: 'flex-start',
    gap: 8,
  },
  text: {
    color: "#999",
    fontFamily: Fonts.dosisSemiBold,
    fontSize: 20,
    lineHeight: 30,
  },
  selectedText: {
    color: "#444",
  },
  description: {
    color: "#999",
    fontFamily: Fonts.dosisMedium,
    fontSize: 12,
    lineHeight: 18,
  },
  iconWrap: {
    width: 120,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center'
  }
});
