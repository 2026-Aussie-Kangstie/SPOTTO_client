import { ChatRoomItem } from "@/components/chat/chat-room-item";
import { Colors, Fonts } from "@/constants/theme";
import { useChatRooms } from "@/hooks/use-chat-rooms";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ChatScreen() {
  const insets = useSafeAreaInsets();
  const { rooms, plates, error } = useChatRooms();

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 8 }]}>
      <Text style={styles.title}>Chat</Text>
      <FlatList
        style={styles.list}
        contentContainerStyle={styles.content}
        data={rooms ?? []}
        keyExtractor={(room) => String(room.roomId)}
        ItemSeparatorComponent={Separator}
        renderItem={({ item }) => (
          <ChatRoomItem room={item} plateNumber={plates[item.roomId] ?? null} />
        )}
        ListEmptyComponent={
          rooms ? (
            <Text style={styles.empty}>There are no chat rooms included</Text>
          ) : undefined
        }
      />
      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  title: {
    paddingHorizontal: 20,
    color: Colors.primary[500],
    fontFamily: Fonts.semiBold,
    fontSize: 32,
  },
  list: {
    flex: 1,
    marginTop: 30,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 20,
  },
  separator: {
    height: 4,
  },
  empty: {
    marginTop: 200,
    color: "#999",
    fontFamily: Fonts.regular,
    fontSize: 16,
    textAlign: "center",
  },
  error: {
    paddingVertical: 8,
    color: "#FF6435",
    fontFamily: Fonts.medium,
    fontSize: 12,
    textAlign: "center",
  },
});
