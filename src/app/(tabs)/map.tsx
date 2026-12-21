import { ApiError } from "@/api/client";
import { getPlaces, getSpots, Place, Spot } from "@/api/spots";
import {
  ActivitySheet,
  SHEET_PEEK_HEIGHT,
} from "@/components/map/activity-sheet";
import { PlaceMarker } from "@/components/map/place-marker";
import { SpotMarker } from "@/components/map/spot-marker";
import BottomSheet from "@gorhom/bottom-sheet";
import { router } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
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
  const [selectedPlaceId, setSelectedPlaceId] = useState<number | null>(null);
  const [spots, setSpots] = useState<Spot[]>([]);
  const [places, setPlaces] = useState<Place[]>([]);
  const [registering, setRegistering] = useState(false);

  const handleError = useCallback((error: unknown) => {
    if (error instanceof ApiError && error.status === 401) {
      router.replace("/(auth)/signin");
      return;
    }
    console.warn(error);
  }, []);

  const loadSpots = useCallback(
    () =>
      getSpots({ lat: MELBOURNE.latitude, lng: MELBOURNE.longitude }).then(
        (response) => setSpots(response.spots),
      ),
    [],
  );

  useEffect(() => {
    Promise.all([
      loadSpots(),
      getPlaces().then((response) => setPlaces(response.places)),
    ]).catch(handleError);
  }, [loadSpots, handleError]);

  const selectSpot = (spotId: number) => {
    setSelectedId(spotId);
    setSelectedPlaceId(null);
    setRegistering(false);
    sheetRef.current?.snapToIndex(1);
  };

  const selectedPlace =
    places.find((place) => place.placeId === selectedPlaceId) ?? null;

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
          setSelectedPlaceId(null);
          setRegistering(false);
          sheetRef.current?.snapToIndex(0);
        }}
      >
        {places
          .filter(
            (place) =>
              !spots.some(
                (spot) => spot.lat === place.lat && spot.lng === place.lng,
              ),
          )
          .map((place) => (
            <PlaceMarker
              key={`place-${place.placeId}`}
              latitude={place.lat}
              longitude={place.lng}
              selected={selectedPlaceId === place.placeId}
              onPress={() => {
                setSelectedPlaceId(place.placeId);
                setSelectedId(null);
                setRegistering(false);
                sheetRef.current?.snapToIndex(1);
              }}
            />
          ))}
        {spots.map((spot) =>
          spot.plateNumber ? (
            <SpotMarker
              key={spot.spotId}
              latitude={spot.lat}
              longitude={spot.lng}
              plateNumber={spot.plateNumber}
              selected={selectedId === spot.spotId}
              onPress={() => selectSpot(spot.spotId)}
            />
          ) : null,
        )}
      </MapView>
      <ActivitySheet
        ref={sheetRef}
        spots={spots}
        selectedSpot={spots.find((spot) => spot.spotId === selectedId) ?? null}
        selectedPlace={selectedPlace}
        placeSpots={
          selectedPlace
            ? spots.filter(
                (spot) =>
                  !!spot.plateNumber &&
                  spot.lat === selectedPlace.lat &&
                  spot.lng === selectedPlace.lng,
              )
            : []
        }
        registering={registering}
        onRegister={() => {
          setRegistering(true);
          sheetRef.current?.snapToIndex(2);
        }}
        onCreated={(spotId) => {
          loadSpots()
            .then(() => selectSpot(spotId))
            .catch(handleError);
        }}
        onSelectSpot={selectSpot}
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
