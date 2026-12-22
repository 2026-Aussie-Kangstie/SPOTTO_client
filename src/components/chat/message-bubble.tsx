import type { ChatMessage } from "@/api/chat";
import { Colors, Fonts } from "@/constants/theme";
import { formatSpotTime } from "@/lib/spot-format";
import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

type MessageBubbleProps = {
  message: ChatMessage;
  mine: boolean;
  senderName: string;
  showName: boolean;
  showTime: boolean;
  continued: boolean;
};

export function MessageBubble({
  message,
  mine,
  senderName,
  showName,
  showTime,
  continued,
}: MessageBubbleProps) {
  if (message.senderId === null) {
    return (
      <View style={styles.system}>
        <Text style={styles.systemText}>{message.content}</Text>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.row,
        mine && styles.rowMine,
        continued && styles.rowContinued,
      ]}
    >
      <View style={[styles.group, mine && styles.groupMine]}>
        {showName && <Text style={styles.name}>{senderName}</Text>}
        {message.type === "IMAGE" ? (
          <Image source={{ uri: message.content }} style={styles.image} />
        ) : (
          <View style={[styles.bubble, mine && styles.bubbleMine]}>
            <Text style={styles.text}>{message.content}</Text>
          </View>
        )}
        {showTime && (
          <Text style={styles.time}>{formatSpotTime(message.sentAt)}</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingHorizontal: 20,
    paddingVertical: 4,
    alignItems: "flex-start",
  },
  rowMine: {
    alignItems: "flex-end",
  },
  rowContinued: {
    paddingTop: 0,
  },
  group: {
    maxWidth: "80%",
    gap: 6,
    alignItems: "flex-start",
  },
  groupMine: {
    alignItems: "flex-end",
  },
  name: {
    color: "#444",
    fontFamily: Fonts.medium,
    fontSize: 14,
  },
  bubble: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.primary[300],
    borderRadius: 22,
    backgroundColor: Colors.primary[100],
  },
  bubbleMine: {
    backgroundColor: Colors.primary[500],
  },
  text: {
    color: "#444",
    fontFamily: Fonts.semiBold,
    fontSize: 20,
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 22,
  },
  time: {
    color: "#444",
    fontFamily: Fonts.regular,
    fontSize: 12,
  },
  system: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    alignItems: "center",
  },
  systemText: {
    color: "#888",
    fontFamily: Fonts.regular,
    fontSize: 12,
  },
});
