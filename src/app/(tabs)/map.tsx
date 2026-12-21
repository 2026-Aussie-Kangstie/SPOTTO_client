import {
  ActivitySheet,
  SHEET_PEEK_HEIGHT,
} from "@/components/map/activity-sheet";
import { SpotMarker } from "@/components/map/spot-marker";
import BottomSheet from "@gorhom/bottom-sheet";
import { useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
import MapView from "react-native-maps";

const MELBOURNE = {
  latitude: -37.8136,
  longitude: 144.9631,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

const MOCK_SPOTS = [
  { spotId: 1, lat: -37.8136, lng: 144.9795, plateNumber: "921-921" },
  { spotId: 2, lat: -37.8057, lng: 144.971, plateNumber: "314-208" },
  { spotId: 3, lat: -37.8304, lng: 144.9796, plateNumber: "572-146" },
  { spotId: 4, lat: -37.8679, lng: 144.974, plateNumber: "805-663" },
  { spotId: 5, lat: -37.8076, lng: 144.9568, plateNumber: "447-390" },
];

export default function MapScreen() {
  const sheetRef = useRef<BottomSheet>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  return (
    <View style={styles.screen}>
      <MapView
        mapType="standard"
        pitchEnabled={false}
        showsBuildings={false}
        toolbarEnabled={false}
        style={styles.map}
        initialRegion={MELBOURNE}
        mapPadding={{ top: 0, right: 0, bottom: SHEET_PEEK_HEIGHT, left: 0 }}
        onPress={(event) => {
          if (event.nativeEvent.action === "marker-press") return;
          setSelectedId(null);
          sheetRef.current?.snapToIndex(0);
        }}
      >
        {MOCK_SPOTS.map((spot) => (
          <SpotMarker
            key={spot.spotId}
            latitude={spot.lat}
            longitude={spot.lng}
            plateNumber={spot.plateNumber}
            selected={selectedId === spot.spotId}
            onPress={() => setSelectedId(spot.spotId)}
          />
        ))}
      </MapView>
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
