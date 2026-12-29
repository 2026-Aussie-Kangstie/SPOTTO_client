import { ApiError } from "@/api/client";
import { getMe } from "@/api/users";
import {
  getPlaces,
  getSpotDetail,
  getSpots,
  Place,
  Spot,
  SpotDetail,
  withDetail,
} from "@/api/spots";
import {
  ActivitySheet,
  SHEET_HALF_HEIGHT,
  SHEET_PEEK_HEIGHT,
} from "@/components/map/activity-sheet";
import { PlaceMarker } from "@/components/map/place-marker";
import { SpotMarker } from "@/components/map/spot-marker";
import BottomSheet from "@gorhom/bottom-sheet";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
import MapView, { Region } from "react-native-maps";

const REFRESH_INTERVAL = 15000;

function keepIfSame<T>(previous: T, next: T) {
  return JSON.stringify(previous) === JSON.stringify(next) ? previous : next;
}

function earliestSpot(spots: Spot[]) {
  return spots.reduce((first, spot) =>
    (spot.startsAt ?? "") < (first.startsAt ?? "") ? spot : first,
  );
}

function isSpotAt(spot: Spot, place: Place) {
  if (!spot.plateNumber) return false;
  if (spot.placeName) return spot.placeName === place.name;
  return spot.lat === place.lat && spot.lng === place.lng;
}

const MELBOURNE = {
  latitude: -37.8136,
  longitude: 144.9631,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

export default function MapScreen() {
  const sheetRef = useRef<BottomSheet>(null);
  const mapRef = useRef<MapView>(null);
  const regionRef = useRef<Region>(MELBOURNE);
  const mapHeightRef = useRef(0);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [mineIds, setMineIds] = useState<number[]>([]);
  const [myId, setMyId] = useState<number | null>(null);
  const [selectedPlaceId, setSelectedPlaceId] = useState<number | null>(null);
  const [spots, setSpots] = useState<Spot[]>([]);
  const [places, setPlaces] = useState<Place[]>([]);
  const [registering, setRegistering] = useState(false);
  const [detail, setDetail] = useState<SpotDetail | null>(null);

  const handleError = useCallback((error: unknown) => {
    if (error instanceof ApiError && error.status === 401) {
      router.replace("/(auth)/signin");
      return;
    }
    console.warn(error);
  }, []);

  useEffect(() => {
    getMe<{ userId: number }>()
      .then((me) => setMyId(me.userId))
      .catch(handleError);
  }, [handleError]);

  const loadSpots = useCallback(
    () =>
      getSpots({ lat: MELBOURNE.latitude, lng: MELBOURNE.longitude }).then(
        (response) => {
          const visible = response.spots.filter(
            (spot) => spot.myRequestStatus !== "REJECTED",
          );
          setSpots((previous) => keepIfSame(previous, visible));
          const mine = response.spots
            .filter((spot) => spot.isMine)
            .map((spot) => spot.spotId);
          setMineIds((previous) => {
            const added = mine.filter((id) => !previous.includes(id));
            return added.length ? [...previous, ...added] : previous;
          });
        },
      ),
    [],
  );

  const refresh = useCallback(
    () =>
      Promise.all([
        loadSpots(),
        getPlaces().then((response) =>
          setPlaces((previous) => keepIfSame(previous, response.places)),
        ),
      ]).catch(handleError),
    [loadSpots, handleError],
  );

  useFocusEffect(
    useCallback(() => {
      refresh();
      const timer = setInterval(refresh, REFRESH_INTERVAL);
      return () => clearInterval(timer);
    }, [refresh]),
  );

  const loadDetail = useCallback(
    (spotId: number) =>
      getSpotDetail(spotId).then((response) =>
        setDetail((previous) => keepIfSame(previous, response)),
      ),
    [],
  );

  useEffect(() => {
    if (selectedId === null) return;
    const load = () => loadDetail(selectedId).catch(handleError);
    load();
    const timer = setInterval(load, REFRESH_INTERVAL);
    return () => clearInterval(timer);
  }, [selectedId, loadDetail, handleError]);

  const focusOn = (latitude: number, longitude: number) => {
    const region = regionRef.current;
    const height = mapHeightRef.current;
    const offset = height
      ? (region.latitudeDelta * (SHEET_HALF_HEIGHT - SHEET_PEEK_HEIGHT)) /
        2 /
        height
      : 0;
    mapRef.current?.animateToRegion(
      { ...region, latitude: latitude - offset, longitude },
      400,
    );
  };

  const selectSpot = (spotId: number) => {
    const spot = spots.find((item) => item.spotId === spotId);
    if (spot) focusOn(spot.lat, spot.lng);
    setSelectedId(spotId);
    setSelectedPlaceId(null);
    setRegistering(false);
    sheetRef.current?.snapToIndex(1);
  };

  const selectPlace = (placeId: number) => {
    setSelectedPlaceId(placeId);
    setSelectedId(null);
    setRegistering(false);
    sheetRef.current?.snapToIndex(1);
  };

  const selectedPlace =
    places.find((place) => place.placeId === selectedPlaceId) ?? null;

  const listedSpot = spots.find((spot) => spot.spotId === selectedId);
  const shownSpot =
    detail && detail.spotId === selectedId
      ? withDetail(
          listedSpot,
          detail,
          mineIds.includes(detail.spotId) || detail.host.userId === myId,
        )
      : (listedSpot ?? null);
  const selectedSpot =
    shownSpot?.myRequestStatus === "REJECTED" ? null : shownSpot;

  const placeSpotsOf = (place: Place) =>
    spots.filter((spot) => isSpotAt(spot, place));

  return (
    <View style={styles.screen}>
      <MapView
        ref={mapRef}
        mapType="standard"
        pitchEnabled={false}
        showsBuildings={false}
        toolbarEnabled={false}
        style={styles.map}
        initialRegion={MELBOURNE}
        onLayout={(event) => {
          mapHeightRef.current = event.nativeEvent.layout.height;
        }}
        onRegionChangeComplete={(region) => {
          regionRef.current = region;
        }}
        mapPadding={{ top: 0, right: 0, bottom: SHEET_PEEK_HEIGHT, left: 0 }}
        onPress={(event) => {
          if (event.nativeEvent.action === "marker-press") return;
          setSelectedId(null);
          setSelectedPlaceId(null);
          setRegistering(false);
          sheetRef.current?.snapToIndex(0);
        }}
      >
        {places.map((place) => {
          const placeSpots = placeSpotsOf(place);
          if (placeSpots.length === 0) {
            return (
              <PlaceMarker
                key={`place-${place.placeId}`}
                latitude={place.lat}
                longitude={place.lng}
                selected={selectedPlaceId === place.placeId}
                onPress={() => selectPlace(place.placeId)}
              />
            );
          }
          return (
            <SpotMarker
              key={`place-${place.placeId}`}
              latitude={place.lat}
              longitude={place.lng}
              plateNumber={
                (
                  placeSpots.find((spot) => spot.spotId === selectedId) ??
                  earliestSpot(placeSpots)
                ).plateNumber ?? ""
              }
              extraCount={placeSpots.length - 1}
              selected={
                selectedPlaceId === place.placeId ||
                placeSpots.some((spot) => spot.spotId === selectedId)
              }
              onPress={() => selectPlace(place.placeId)}
            />
          );
        })}
      </MapView>
      <ActivitySheet
        ref={sheetRef}
        spots={spots}
        selectedSpot={selectedSpot}
        selectedPlace={selectedPlace}
        placeSpots={selectedPlace ? placeSpotsOf(selectedPlace) : []}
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
        onRequested={() => {
          loadSpots().catch(handleError);
          if (selectedId !== null) loadDetail(selectedId).catch(handleError);
        }}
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
