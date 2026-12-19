import { PrimaryButton } from "@/components/common/primary-button";
import { StyleSheet, View } from "react-native";

export default function PlateScreen() {
  const handlesubmit = () => {
  };
  return (
    <View style={styles.screen}>
      <PrimaryButton label="Finish" onPress={handlesubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingBottom: 24,
    backgroundImage:
      "linear-gradient(180deg, #FFFFFF 0%, rgba(255, 201, 53, 0.5) 100%)",
  },
});
