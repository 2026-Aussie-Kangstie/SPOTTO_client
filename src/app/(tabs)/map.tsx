import { ApiError } from "@/api/client";
import { getSpots, Spot } from "@/api/spots";
import {
  ActivitySheet,
  SHEET_PEEK_HEIGHT,
} from "@/components/map/activity-sheet";
import { SpotMarker } from "@/components/map/spot-marker";
import BottomSheet from "@gorhom/bottom-sheet";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
import MapView from "react-native-maps";

const MELBOURNE = {
  latitude: -37.8136,
  longitude: 144.9631,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

export default function MapScreen() {
  const sheetRef = useRef<BottomSheet>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [spots, setSpots] = useState<Spot[]>([]);

  useEffect(() => {
    getSpots({ lat: MELBOURNE.latitude, lng: MELBOURNE.longitude })
      .then(({ spots }) => setSpots(spots))
      .catch((error) => {
        if (error instanceof ApiError && error.status === 401) {
          router.replace("/(auth)/signin");
          return;
        }
        console.warn(error);
      });
  }, []);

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
        {spots.map((spot) =>
          spot.plateNumber ? (
            <SpotMarker
              key={spot.spotId}
              latitude={spot.lat}
              longitude={spot.lng}
              plateNumber={spot.plateNumber}
              selected={selectedId === spot.spotId}
              onPress={() => {
                setSelectedId(spot.spotId);
                sheetRef.current?.snapToIndex(1);
              }}
            />
          ) : null,
        )}
      </MapView>
      <ActivitySheet
        ref={sheetRef}
        spots={spots}
        selectedSpot={spots.find((spot) => spot.spotId === selectedId) ?? null}
      />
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
