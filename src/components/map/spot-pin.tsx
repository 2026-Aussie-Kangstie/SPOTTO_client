import { Colors } from "@/constants/theme";
import { StyleSheet, View } from "react-native";
import { PlateBadge } from "./plate-badge";

type SpotPinProps = {
  plateNumber: string;
  selected?: boolean;
};

export function SpotPin({ plateNumber, selected = false }: SpotPinProps) {
  const color = selected ? Colors.primary[200] : "#ffffff";

  return (
    <View style={styles.pin}>
      <View style={[styles.bubble, { backgroundColor: color }]}>
        <PlateBadge plateNumber={plateNumber} style={styles.badge} />
      </View>
      <View style={[styles.tail, { borderTopColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  pin: {
    width: 96,
    alignItems: "center",
  },
  bubble: {
    width: 96,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    alignItems: "center",
    boxShadow: "4px 4px 5px rgba(0, 0, 0, 0.05)",
  },
  badge: {
    gap: 4,
  },
  tail: {
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderTopWidth: 8,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
  },
});
