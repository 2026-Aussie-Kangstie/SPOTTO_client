import type { ChatMessage } from "@/api/chat";
import { MessageBubble } from "@/components/chat/message-bubble";
import { Colors, Fonts } from "@/constants/theme";
import { useChatRoom } from "@/hooks/use-chat-room";
import { formatChatDate, formatSpotTime, isSameDay } from "@/lib/spot-format";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function sameRun(a: ChatMessage | undefined, b: ChatMessage | undefined) {
  if (!a || !b || a.senderId === null || a.senderId !== b.senderId) {
    return false;
  }
  return (
    isSameDay(a.sentAt, b.sentAt) &&
    formatSpotTime(a.sentAt) === formatSpotTime(b.sentAt)
  );
}

export default function ChatRoomScreen() {
  const { roomId } = useLocalSearchParams<{ roomId: string }>();
  const insets = useSafeAreaInsets();
  const { room, messages, myId, error, sending, send } = useChatRoom(
    Number(roomId),
  );
  const [text, setText] = useState("");
  const newestFirst = useMemo(() => [...messages].reverse(), [messages]);

  const names = useMemo(() => {
    const map = new Map<number, string>();
    room?.members.forEach((member) => {
      map.set(member.userId, member.nickname || member.plateNumber || "Guest");
    });
    return map;
  }, [room]);

  const canSend = text.trim().length > 0 && !sending;

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/chat");
  };

  const openMenu = () => {
    // TODO:
  };

  const submit = async () => {
    const content = text;
    setText("");
    if (!(await send(content))) setText(content);
  };

  return (
    <KeyboardAvoidingView style={styles.screen} behavior="padding">
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back"
          hitSlop={12}
          onPress={goBack}
        >
          <Image
            source={require("@/assets/icon/icon-back-20.svg")}
            style={styles.icon}
          />
        </Pressable>
        <Text style={styles.title} numberOfLines={1}>
          {room?.name ?? ""}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Menu"
          hitSlop={12}
          onPress={openMenu}
        >
          <Image
            source={require("@/assets/icon/icon-hamburger-30.svg")}
            style={styles.menuIcon}
          />
        </Pressable>
      </View>

      <FlatList
        inverted
        style={styles.list}
        contentContainerStyle={styles.listContent}
        data={newestFirst}
        keyExtractor={(item) => String(item.messageId)}
        renderItem={({ item, index }) => {
          const mine = item.senderId === myId;
          const previous = newestFirst[index + 1];
          const next = newestFirst[index - 1];
          const continued = sameRun(previous, item);
          const newDay = !previous || !isSameDay(previous.sentAt, item.sentAt);
          return (
            <View>
              {newDay && (
                <Text
                  style={[styles.dateLabel, !!previous && styles.dateLabelGap]}
                >
                  {formatChatDate(item.sentAt)}
                </Text>
              )}
              <MessageBubble
                message={item}
                mine={mine}
                senderName={
                  item.senderId === null
                    ? ""
                    : (names.get(item.senderId) ?? "Guest")
                }
                showName={!mine && !continued}
                showTime={!sameRun(item, next)}
                continued={continued}
              />
            </View>
          );
        }}
      />

      {!!error && <Text style={styles.error}>{error}</Text>}

      <View
        style={[
          styles.inputBar,
          { paddingBottom: Math.max(insets.bottom, 16) },
        ]}
      >
        <View style={styles.plusButton}>
          <Image
            source={require("@/assets/icon/icon-plus-20.svg")}
            style={styles.icon}
          />
        </View>
        <TextInput
          style={styles.input}
          placeholder="Write a message."
          placeholderTextColor="#888"
          multiline
          maxLength={1000}
          value={text}
          onChangeText={setText}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Send"
          disabled={!canSend}
          style={[styles.sendButton, !canSend && styles.sendButtonDisabled]}
          onPress={submit}
        >
          <Image
            source={require("@/assets/icon/icon-arrow-20.svg")}
            style={[styles.icon, canSend ? styles.sendIconActive : styles.sendIcon]}
          />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFFDF6",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingBottom: 17,
    borderBottomWidth: 1,
    borderBottomColor: "#D9D9D9",
    backgroundColor: "#FFF",
  },
  icon: {
    width: 20,
    height: 20,
  },
  menuIcon: {
    width: 30,
    height: 30,
  },
  title: {
    flex: 1,
    color: "#444",
    fontFamily: Fonts.semiBold,
    fontSize: 20,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingVertical: 36,
  },
  dateLabel: {
    marginBottom: 4,
    textAlign: "center",
    color: "#888",
    fontFamily: Fonts.medium,
    fontSize: 12,
  },
  dateLabelGap: {
    marginTop: 12,
  },
  error: {
    paddingVertical: 8,
    color: "#FF6435",
    fontFamily: Fonts.medium,
    fontSize: 12,
    textAlign: "center",
  },
  inputBar: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    paddingHorizontal: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#D9D9D9",
    backgroundColor: "#FFF",
  },
  plusButton: {
    width: 40,
    height: 40,
    marginBottom: 2.5,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: Colors.primary[100],
    borderRadius: 100,
    backgroundColor: Colors.primary[500],
  },
  input: {
    flex: 1,
    minHeight: 45,
    maxHeight: 120,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#D9D9D9",
    borderRadius: 24,
    backgroundColor: "#FFF",
    color: "#000",
    fontFamily: Fonts.medium,
    fontSize: 16,
    outlineWidth: 0,
    includeFontPadding: false,
  },
  sendButton: {
    width: 40,
    height: 40,
    marginBottom: 2.5,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: Colors.primary[500],
    borderRadius: 100,
    backgroundColor: Colors.primary[500],
  },
  sendButtonDisabled: {
    borderColor: "#D9D9D9",
    backgroundColor: "#D9D9D9",
  },
  sendIcon: {
    transform: [{ rotate: "180deg" }],
  },
  sendIconActive: {
    transform: [{ rotate: "90deg" }],
  },
});
