import { Image } from "expo-image";
import { StyleSheet } from "react-native";
import { PinMarker, PinMarkerProps } from "./pin-marker";

export function PlaceMarker(props: PinMarkerProps) {
  return (
    <PinMarker {...props} anchor={{ x: 0.44, y: 0.79 }}>
      <Image
        source={
          props.selected
            ? require("@/assets/icon/pin-place-selected.svg")
            : require("@/assets/icon/pin-place.svg")
        }
        style={styles.pin}
      />
    </PinMarker>
  );
}

const styles = StyleSheet.create({
  pin: {
    width: 66,
    height: 65.769,
  },
});
