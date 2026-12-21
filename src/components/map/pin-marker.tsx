import { ReactNode, useEffect, useState } from "react";
import { Marker } from "react-native-maps";

export type PinMarkerProps = {
  latitude: number;
  longitude: number;
  selected: boolean;
  onPress: () => void;
};

type Props = PinMarkerProps & {
  anchor: { x: number; y: number };
  appearanceKey?: string;
  children: ReactNode;
};

function PinMarkerView({
  latitude,
  longitude,
  anchor,
  onPress,
  children,
}: Props) {
  const [tracking, setTracking] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setTracking(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Marker
      coordinate={{ latitude, longitude }}
      anchor={anchor}
      tracksViewChanges={tracking}
      onPress={onPress}
    >
      {children}
    </Marker>
  );
}

export function PinMarker(props: Props) {
  return (
    <PinMarkerView
      key={`${props.selected}-${props.appearanceKey ?? ""}`}
      {...props}
    />
  );
}
