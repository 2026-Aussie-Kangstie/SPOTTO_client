import {
  ActivitySheet,
  SHEET_PEEK_HEIGHT,
} from "@/components/map/activity-sheet";
import BottomSheet from "@gorhom/bottom-sheet";
import { useRef } from "react";
import { StyleSheet, View } from "react-native";
import MapView from "react-native-maps";

const SYDNEY = {
  latitude: -33.8688,
  longitude: 151.2093,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

export default function MapScreen() {
  const sheetRef = useRef<BottomSheet>(null);

  return (
    <View style={styles.screen}>
      <MapView
        mapType="standard"
        pitchEnabled={false}
        showsBuildings={false}
        style={styles.map}
        initialRegion={SYDNEY}
        mapPadding={{ top: 0, right: 0, bottom: SHEET_PEEK_HEIGHT, left: 0 }}
        onPress={() => sheetRef.current?.snapToIndex(0)}
      />
      <ActivitySheet ref={sheetRef} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
});
