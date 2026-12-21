import { logout } from "@/api/auth";
import { PrimaryButton } from "@/components/common/primary-button";
import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.warn(err);
    }
    router.replace("/(auth)/signin");
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <Text>profile 페이지</Text>
      <PrimaryButton
        label="Log out"
        onPress={handleLogout}
        style={styles.btnLogout}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  btnLogout: {
    margin: 20,
  },
});
