import { InputField } from "@/components/common/input-field";
import { Colors, Fonts } from "@/constants/theme";
import { useOnboarding } from "@/context/onboarding";
import { StyleSheet, Text, View } from "react-native";

export default function LocationScreen() {
  const { state, setState, location, setLocation } = useOnboarding();

  return (
    <View style={styles.wrap}>
      <View style={styles.wrapText}>
        <Text style={styles.title}>Location</Text>
        <Text style={styles.note}>What your location</Text>
      </View>
      <InputField
        label="States / Territories"
        placeholder="Victoria"
        value={state}
        setter={setState}
        variant="stacked"
      />
      <InputField
        label="location"
        placeholder="Melbourne"
        value={location}
        setter={setLocation}
        variant="stacked"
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
