import { AutocompleteField } from "@/components/common/autocomplete-field";
import { STATES } from "@/constants/australia";
import { Colors, Fonts } from "@/constants/theme";
import { useOnboarding } from "@/context/onboarding";
import { useLocations } from "@/hooks/use-locations";
import { useRef } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function LocationScreen() {
  const { state, setState, location, setLocation } = useOnboarding();

  const lastState = useRef(state);
  const { cities, isLoading, error } = useLocations(state);
  const isStateSelected = STATES.includes(state);
  const locationPlaceholder = !isStateSelected
    ? "Select a state first"
    : isLoading
      ? "Loading..."
      : (cities[0] ?? "");

  const handleStateChange = (text: string) => {
    if (STATES.includes(state)) lastState.current = state;
    setState(text);
    if (STATES.includes(text) && text !== lastState.current) {
      setLocation("");
      lastState.current = text;
    }
  };

  return (
    <View style={styles.wrap}>
      <View style={styles.wrapText}>
        <Text style={styles.title}>Location</Text>
        <Text style={styles.note}>What your location</Text>
      </View>
      <AutocompleteField
        label="States / Territories"
        placeholder="Victoria (VIC)"
        value={state}
        setter={handleStateChange}
        options={STATES}
      />
      <AutocompleteField
        label="location"
        placeholder={locationPlaceholder}
        value={location}
        setter={setLocation}
        options={cities}
        disabled={!isStateSelected || isLoading}
        error={error}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 32,
    alignItems: "flex-start",
  },
  wrapText: {
    alignItems: "flex-start",
    gap: 9,
  },
  title: {
    color: Colors.primary[500],
    fontFamily: Fonts.dosisSemiBold,
    fontSize: 32,
  },
  note: {
    color: "#444",
    fontSize: 16,
    fontFamily: Fonts.dosisMedium,
  },
});
