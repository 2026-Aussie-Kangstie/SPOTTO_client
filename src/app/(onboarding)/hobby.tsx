import { SelectButton } from "@/components/common/select-button";
import { HOBBIES } from "@/constants/hobbies";
import { Colors, Fonts } from "@/constants/theme";
import { useOnboarding } from "@/context/onboarding";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function HobbyScreen() {
  const { hobby, setHobby } = useOnboarding();

  return (
    <ScrollView
      contentContainerStyle={styles.wrap}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.wrapText}>
        <Text style={styles.title}>Hobby</Text>
        <Text style={styles.note}>What&apos;s your Hobby</Text>
      </View>
      <View style={styles.options}>
        {Object.entries(HOBBIES).map(([name, example]) => (
          <SelectButton
            key={name}
            label={name}
            description={example}
            selected={hobby === name}
            onPress={() => setHobby(name)}
          />
        ))}
      </View>
    </ScrollView>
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
  options: {
    alignSelf: "stretch",
    gap: 12,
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
