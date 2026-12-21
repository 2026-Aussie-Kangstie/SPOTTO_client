import { ActivitySheet } from "@/components/map/activity-sheet";
import BottomSheet from "@gorhom/bottom-sheet";
import { useRef, useSyncExternalStore } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const subscribe = () => () => {};

export default function MapScreen() {
  const sheetRef = useRef<BottomSheet>(null);
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  return (
    <View style={styles.screen}>
      <Pressable
        style={styles.map}
        onPress={() => sheetRef.current?.snapToIndex(0)}
      >
        <Text>Maps are only available on Android and iOS.</Text>
      </Pressable>
      {mounted && <ActivitySheet ref={sheetRef} />}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  map: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EAEAEA",
  },
});
