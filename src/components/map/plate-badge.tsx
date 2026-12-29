import { Colors, Fonts } from "@/constants/theme";
import { Image } from "expo-image";
import { StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";

type PlateBadgeProps = {
  plateNumber: string;
  style?: StyleProp<ViewStyle>;
  hideCar?: boolean;
};

export function PlateBadge({
  plateNumber,
  style,
  hideCar,
}: PlateBadgeProps) {
  return (
    <View style={[styles.badge, style]}>
      {!hideCar && (
        <View style={styles.carArea}>
          <Image
            source={require("@/assets/icon/SPORT.svg")}
            style={styles.car}
          />
        </View>
      )}
      <View style={styles.plate}>
        <View style={styles.plateInner}>
          {plateNumber.split("-").map((part, index) => (
            <Text key={index} style={styles.plateText}>
              {part}
            </Text>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    width: 80,
  },
  carArea: {
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  car: {
    width: 75,
    height: 26.8,
  },
  plate: {
    padding: 1,
    backgroundColor: Colors.primary[500],
  },
  plateInner: {
    height: 26,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    borderWidth: 0.6,
    borderColor: Colors.primary[900],
  },
  plateText: {
    color: Colors.primary[900],
    fontFamily: Fonts.bold,
    fontSize: 16,
  },
});
