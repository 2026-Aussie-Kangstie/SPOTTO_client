import type { RoomSummary } from "@/api/chat";
import { Fonts } from "@/constants/theme";
import { formatSpotTime } from "@/lib/spot-format";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { PlateBadge } from "../map/plate-badge";

type ChatRoomItemProps = {
  room: RoomSummary;
  plateNumber: string | null;
};

export function ChatRoomItem({ room, plateNumber }: ChatRoomItemProps) {
  const direct = room.type === "DIRECT";

  return (
    <Pressable
      accessibilityRole="button"
      style={styles.item}
      onPress={() =>
        router.push({
          pathname: "/chat/[roomId]",
          params: { roomId: String(room.roomId) },
        })
      }
    >
      {direct ? (
        <View style={styles.directPlate}>
          {plateNumber ? (
            <PlateBadge plateNumber={plateNumber} hideCar />
          ) : null}
        </View>
      ) : (
        <View style={styles.plateBox}>
          {plateNumber ? (
            <View style={styles.plate}>
              <PlateBadge plateNumber={plateNumber} style={styles.badge} />
            </View>
          ) : null}
        </View>
      )}
      <View style={[styles.info, direct && styles.directInfo]}>
        <View style={styles.head}>
          <View style={styles.titleRow}>
            <Text style={styles.title} numberOfLines={1}>
              {room.name}
            </Text>
            {!direct && (
              <Text style={styles.count}>
                {room.maxMembers === undefined
                  ? `${room.memberCount} people`
                  : `${room.memberCount}/${room.maxMembers}`}
              </Text>
            )}
          </View>
          {!!room.lastMessageAt && (
            <Text style={styles.time}>{formatSpotTime(room.lastMessageAt)}</Text>
          )}
        </View>
        <Text style={styles.message} numberOfLines={1}>
          {room.lastMessage ?? ""}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#D9D9D9",
    backgroundColor: "#FFF",
  },
  plateBox: {
    width: 74,
    height: 60,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 6,
    borderWidth: 0.75,
    borderColor: "#D9D9D9",
    borderRadius: 3,
  },
  plate: {
    width: 60,
    height: 51,
  },
  badge: {
    transform: [{ scale: 0.75 }],
    transformOrigin: "top left",
  },
  directPlate: {
    width: 80,
  },
  info: {
    flex: 1,
    gap: 16,
  },
  directInfo: {
    gap: 8,
  },
  head: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  titleRow: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  title: {
    flexShrink: 1,
    color: "#444",
    fontFamily: Fonts.dosisSemiBold,
    fontSize: 16,
  },
  count: {
    color: "#444",
    fontFamily: Fonts.dosisMedium,
    fontSize: 14,
  },
  time: {
    color: "#888",
    fontFamily: Fonts.dosisMedium,
    fontSize: 12,
  },
  message: {
    color: "#444",
    fontFamily: Fonts.dosisMedium,
    fontSize: 14,
  },
});
