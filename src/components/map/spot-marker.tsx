import { useEffect, useState } from "react";
import { Marker } from "react-native-maps";
import { SpotPin } from "./spot-pin";

type SpotMarkerProps = {
  latitude: number;
  longitude: number;
  plateNumber: string;
  selected: boolean;
  onPress: () => void;
};

function SpotMarkerView({
  latitude,
  longitude,
  plateNumber,
  selected,
  onPress,
}: SpotMarkerProps) {
  const [tracking, setTracking] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setTracking(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Marker
      coordinate={{ latitude, longitude }}
      anchor={{ x: 0.5, y: 1 }}
      tracksViewChanges={tracking}
      onPress={onPress}
    >
      <SpotPin plateNumber={plateNumber} selected={selected} />
    </Marker>
  );
}

export function SpotMarker(props: SpotMarkerProps) {
  return <SpotMarkerView key={String(props.selected)} {...props} />;
}
