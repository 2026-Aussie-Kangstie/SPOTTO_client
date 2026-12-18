import { AutocompleteField } from "@/components/common/autocomplete-field";
import { CITIES, STATES } from "@/constants/australia";
import { Colors, Fonts } from "@/constants/theme";
import { useOnboarding } from "@/context/onboarding";
import { useRef } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function LocationScreen() {
  const { state, setState, location, setLocation } = useOnboarding();

  const lastState = useRef(state);
  const cities = CITIES[state] ?? [];
  const isStateSelected = STATES.includes(state);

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
        placeholder="Victoria"
        value={state}
        setter={handleStateChange}
        options={STATES}
      />
      <AutocompleteField
        label="location"
        placeholder={cities[0] ?? "Select a state first"}
        value={location}
        setter={setLocation}
        options={cities}
        disabled={!isStateSelected}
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
    fontFamily: Fonts.semiBold,
    fontSize: 32,
  },
  note: {
    color: "#444",
    fontSize: 16,
    fontFamily: Fonts.regular,
  },
});
