import { ChatRoomItem } from "@/components/chat/chat-room-item";
import { Colors, Fonts } from "@/constants/theme";
import { useChatRooms } from "@/hooks/use-chat-rooms";
import { SectionList, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ChatScreen() {
  const insets = useSafeAreaInsets();
  const { rooms, plates, error } = useChatRooms();

  const sections = [
    {
      title: "Spotto Group",
      data: rooms?.filter((room) => room.type !== "DIRECT") ?? [],
    },
    {
      title: "Friend",
      data: rooms?.filter((room) => room.type === "DIRECT") ?? [],
    },
  ].filter((section) => section.data.length > 0);

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 8 }]}>
      <Text style={styles.title}>Chat</Text>
      <SectionList
        style={styles.list}
        contentContainerStyle={styles.content}
        sections={sections}
        stickySectionHeadersEnabled={false}
        keyExtractor={(room) => String(room.roomId)}
        ItemSeparatorComponent={Separator}
        renderSectionHeader={({ section }) => (
          <Text
            style={[
              styles.sectionTitle,
              section !== sections[0] && styles.sectionGap,
            ]}
          >
            {section.title}
          </Text>
        )}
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
    marginTop: 20,
  },
  sectionTitle: {
    marginBottom: 12,
    color: "#444",
    fontFamily: Fonts.semiBold,
    fontSize: 16,
  },
  sectionGap: {
    marginTop: 40,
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
