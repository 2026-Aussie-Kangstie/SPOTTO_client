import type { Place, Spot } from "@/api/spots";
import { Fonts } from "@/constants/theme";
import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";
import { SheetTouchable } from "./sheet-touchable";
import { SpotCard } from "./spot-card";

type PlacePanelProps = {
  place: Place;
  spots: Spot[];
  onAdd?: () => void;
  onSelectSpot?: (spotId: number) => void;
};

export function PlacePanel({
  place,
  spots,
  onAdd,
  onSelectSpot,
}: PlacePanelProps) {
  return (
    <View style={[styles.panel, spots.length > 0 && styles.panelFilled]}>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.name}>{place.name}</Text>
          {!!place.address && (
            <Text style={styles.address}>{place.address}</Text>
          )}
        </View>
        <View style={styles.plusWrap}>
          <SheetTouchable
            accessibilityRole="button"
            accessibilityLabel="Register a pin"
            onPress={onAdd}
          >
            <Image
              source={require("@/assets/icon/icon-plus-30.svg")}
              style={styles.plus}
            />
          </SheetTouchable>
        </View>
      </View>

      <View style={styles.list}>
        {spots.length === 0 && (
          <Text style={styles.empty}>No pins have been registered.</Text>
        )}
        {spots.map((spot) => (
          <SheetTouchable
            key={spot.spotId}
            accessibilityRole="button"
            onPress={() => onSelectSpot?.(spot.spotId)}
          >
            <SpotCard spot={spot} />
          </SheetTouchable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    paddingTop: 13,
    gap: 40,
  },
  panelFilled: {
    gap: 20,
  },
  header: {
    gap: 20,
  },
  headerText: {
    gap: 4,
  },
  name: {
    color: "#444",
    fontFamily: Fonts.dosisSemiBold,
    fontSize: 20,
  },
  address: {
    color: "#999",
    fontFamily: Fonts.dosisMedium,
    fontSize: 14,
  },
  plusWrap: {
    alignSelf: "flex-start",
  },
  plus: {
    width: 30,
    height: 30,
  },
  list: {
    gap: 16,
  },
  empty: {
    color: "#999",
    fontFamily: Fonts.regular,
    fontSize: 16,
    textAlign: "center",
  },
});
