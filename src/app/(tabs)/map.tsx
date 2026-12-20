import { StyleSheet, View } from "react-native";
import MapView from "react-native-maps";

const SYDNEY = {
  latitude: -33.8688,
  longitude: 151.2093,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

export default function MapScreen() {
  return (
    <View style={styles.screen}>
      <MapView
        mapType="standard"
        pitchEnabled={false}
        showsBuildings={false}
        style={styles.map}
        initialRegion={SYDNEY}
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
