import { InputField } from "@/components/common/input-field";
import { Colors, Fonts } from "@/constants/theme";
import { useOnboarding } from "@/context/onboarding";
import { StyleSheet, Text, View } from "react-native";

export default function NicknameScreen() {
  const { nickname, setNickname } = useOnboarding();

  return (
    <View style={styles.wrap}>
      <View style={styles.wrapText}>
        <Text style={styles.title}>Nickname</Text>
        <Text style={styles.note}>Make your nickname</Text>
      </View>
      <InputField
        label="Nickname"
        placeholder="Melbourne"
        value={nickname}
        setter={setNickname}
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
    fontFamily: Fonts.dosisSemiBold,
    fontSize: 32,
  },
  note: {
    color: "#444",
    fontSize: 16,
    fontFamily: Fonts.dosisMedium,
  },
});
