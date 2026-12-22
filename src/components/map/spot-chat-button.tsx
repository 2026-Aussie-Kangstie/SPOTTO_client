import { PrimaryButton } from "@/components/common/primary-button";
import { router } from "expo-router";
import { StyleSheet, View } from "react-native";

type SpotChatButtonProps = {
  roomId: number;
};

export function SpotChatButton({ roomId }: SpotChatButtonProps) {
  return (
    <View style={styles.wrap}>
      <PrimaryButton
        label="Go to chat"
        onPress={() =>
          router.push({
            pathname: "/chat/[roomId]",
            params: { roomId: String(roomId) },
          })
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignSelf: "stretch",
    marginTop: 8,
  },
});
