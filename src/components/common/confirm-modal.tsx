import { Fonts } from "@/constants/theme";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  visible: boolean;
  message: string;
  closeLabel?: string;
  confirmLabel: string;
  onClose: () => void;
  onConfirm: () => void;
};

export function ConfirmModal({
  visible,
  message,
  closeLabel = "Close",
  confirmLabel,
  onClose,
  onConfirm,
}: Props) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <View style={styles.body}>
            <Text style={styles.message}>{message}</Text>
          </View>
          <View style={styles.buttons}>
            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.button,
                styles.close,
                pressed && styles.pressed,
              ]}
              onPress={onClose}
            >
              <Text style={styles.closeText}>{closeLabel}</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.button,
                styles.confirm,
                pressed && styles.pressed,
              ]}
              onPress={onConfirm}
            >
              <Text style={styles.confirmText}>{confirmLabel}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
    backgroundColor: "#00000080",
  },
  card: {
    alignSelf: "stretch",
    maxWidth: 342,
    overflow: "hidden",
    borderRadius: 16,
  },
  body: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
    paddingVertical: 20,
    backgroundColor: "#FFF",
  },
  message: {
    color: "#444",
    fontFamily: Fonts.medium,
    fontSize: 16,
    textAlign: "center",
  },
  buttons: {
    flexDirection: "row",
  },
  button: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
    paddingVertical: 12,
  },
  close: {
    backgroundColor: "#D9D9D9",
  },
  confirm: {
    backgroundColor: "#FF6435",
  },
  closeText: {
    color: "#444",
    fontFamily: Fonts.medium,
    fontSize: 16,
  },
  confirmText: {
    color: "#FFF",
    fontFamily: Fonts.medium,
    fontSize: 16,
  },
  pressed: {
    opacity: 0.7,
  },
});
