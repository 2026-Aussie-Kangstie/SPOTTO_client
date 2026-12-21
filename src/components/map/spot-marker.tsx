import { PinMarker, PinMarkerProps } from "./pin-marker";
import { SpotPin } from "./spot-pin";

type SpotMarkerProps = PinMarkerProps & {
  plateNumber: string;
};

export function SpotMarker({ plateNumber, ...props }: SpotMarkerProps) {
  return (
    <PinMarker
      {...props}
      anchor={{ x: 0.5, y: 1 }}
      appearanceKey={plateNumber}
    >
      <SpotPin plateNumber={plateNumber} selected={props.selected} />
    </PinMarker>
  );
}
