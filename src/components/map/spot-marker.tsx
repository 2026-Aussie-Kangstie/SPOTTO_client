import { PinMarker, PinMarkerProps } from "./pin-marker";
import { SpotPin } from "./spot-pin";

type SpotMarkerProps = PinMarkerProps & {
  plateNumber: string;
  extraCount?: number;
};

export function SpotMarker({
  plateNumber,
  extraCount = 0,
  ...props
}: SpotMarkerProps) {
  return (
    <PinMarker
      {...props}
      anchor={{ x: 0.5, y: 1 }}
      appearanceKey={`${plateNumber}-${extraCount}`}
    >
      <SpotPin
        plateNumber={plateNumber}
        selected={props.selected}
        extraCount={extraCount}
      />
    </PinMarker>
  );
}
