import { Colors, Fonts } from "@/constants/theme";
import BottomSheet, {
  BottomSheetScrollView,
  TouchableOpacity as SheetTouchable,
} from "@gorhom/bottom-sheet";
import { Image } from "expo-image";
import { Ref, useState } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";

const Touchable = Platform.OS === "web" ? Pressable : SheetTouchable;

export const SHEET_PEEK_HEIGHT = 172;

const SNAP_POINTS = [SHEET_PEEK_HEIGHT, 467];

const TABS = [
  { key: "local", label: "local", title: "Local" },
  { key: "mypin", label: "Mypin", title: "Mypin" },
] as const;

const CATEGORIES = ["All", "Sport", "Food", "Shopping", "Culture"] as const;

const MOCK_SPOTS = [
  {
    id: 1,
    title: "Play basketball",
    category: "Sport",
    members: "2/5 people",
    host: "Jarry",
    plate: ["921", "921"],
    date: "Dec 24",
    time: "12:30 ~ 13:30",
    place: "Hayes Park",
    isMine: false,
  },
  {
    id: 2,
    title: "Brunch together",
    category: "Food",
    members: "1/4 people",
    host: "Mia",
    plate: ["314", "208"],
    date: "Dec 24",
    time: "10:00 ~ 11:30",
    place: "Surry Hills",
    isMine: false,
  },
  {
    id: 3,
    title: "Weekend market",
    category: "Shopping",
    members: "3/6 people",
    host: "Leo",
    plate: ["572", "146"],
    date: "Dec 26",
    time: "09:00 ~ 12:00",
    place: "Paddy's Markets",
    isMine: false,
  },
  {
    id: 4,
    title: "Art gallery tour",
    category: "Culture",
    members: "2/4 people",
    host: "Sora",
    plate: ["805", "663"],
    date: "Dec 27",
    time: "14:00 ~ 16:00",
    place: "Art Gallery of NSW",
    isMine: true,
  },
  {
    id: 5,
    title: "Evening tennis",
    category: "Sport",
    members: "1/2 people",
    host: "Noah",
    plate: ["447", "390"],
    date: "Dec 28",
    time: "18:00 ~ 19:00",
    place: "Moore Park",
    isMine: true,
  },
  {
    id: 6,
    title: "Night noodle run",
    category: "Food",
    members: "4/8 people",
    host: "Yuna",
    plate: ["128", "754"],
    date: "Dec 29",
    time: "19:30 ~ 21:00",
    place: "Chinatown",
    isMine: false,
  },
];

export function ActivitySheet({ ref }: { ref?: Ref<BottomSheet> }) {
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("local");
  const [category, setCategory] =
    useState<(typeof CATEGORIES)[number]>("All");

  const spots = MOCK_SPOTS.filter(
    (item) =>
      (tab === "local" || item.isMine) &&
      (category === "All" || item.category === category),
  );

  return (
    <BottomSheet
      ref={ref}
      index={0}
      snapPoints={SNAP_POINTS}
      enableDynamicSizing={false}
      backgroundStyle={styles.background}
      handleIndicatorStyle={styles.grabber}
    >
      <BottomSheetScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.toggle}>
          {TABS.map((item) => (
            <View key={item.key} style={styles.toggleItem}>
              <Touchable
                accessibilityRole="button"
                accessibilityState={{ selected: tab === item.key }}
                style={[
                  styles.toggleButton,
                  tab === item.key && styles.toggleSelected,
                ]}
                onPress={() => setTab(item.key)}
              >
                <Text style={styles.toggleText}>{item.label}</Text>
              </Touchable>
            </View>
          ))}
        </View>

        <View style={styles.filterArea}>
          <Text style={styles.title}>
            {TABS.find((item) => item.key === tab)?.title}
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filterScroll}
            contentContainerStyle={styles.filterList}
          >
            {CATEGORIES.map((item) => (
              <Touchable
                key={item}
                accessibilityRole="button"
                accessibilityState={{ selected: category === item }}
                style={[
                  styles.filter,
                  category === item && styles.filterSelected,
                ]}
                onPress={() => setCategory(item)}
              >
                <Text style={styles.toggleText}>{item}</Text>
              </Touchable>
            ))}
          </ScrollView>
        </View>

        <View style={styles.list}>
          {spots.map((item) => (
            <View key={item.id} style={styles.card}>
              <View style={styles.cardLeft}>
                <View style={styles.plateArea}>
                  <View style={styles.carArea}>
                    <Image
                      source={require("@/assets/icon/SPORT.svg")}
                      style={styles.car}
                    />
                  </View>
                  <View style={styles.plate}>
                    <View style={styles.plateInner}>
                      {item.plate.map((part, index) => (
                        <Text key={index} style={styles.plateText}>
                          {part}
                        </Text>
                      ))}
                    </View>
                  </View>
                </View>
                <View style={styles.info}>
                  <View style={styles.infoTop}>
                    <Text style={styles.cardTitle}>{item.title}</Text>
                    <Text style={styles.detail}>{item.members}</Text>
                  </View>
                  <Text style={styles.host}>{item.host}</Text>
                </View>
              </View>
              <View style={styles.schedule}>
                <Text style={styles.detail}>{item.date}</Text>
                <Text style={styles.detail}>{item.time}</Text>
                <Text style={styles.detail}>{item.place}</Text>
              </View>
            </View>
          ))}
        </View>
      </BottomSheetScrollView>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  background: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: "#FFFFFF",
    boxShadow: "0px -2px 8px rgba(0, 0, 0, 0.08)",
  },
  grabber: {
    width: 36,
    height: 5,
    backgroundColor: "rgba(60, 60, 67, 0.3)",
  },
  content: {
    paddingTop: 8,
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 20,
  },
  toggle: {
    flexDirection: "row",
    gap: 12,
    padding: 4,
    borderRadius: 100,
    backgroundColor: Colors.primary[100],
  },
  toggleItem: {
    flex: 1,
  },
  toggleButton: {
    height: 36,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 100,
  },
  toggleSelected: {
    backgroundColor: Colors.primary[500],
  },
  toggleText: {
    color: "#444",
    fontFamily: Fonts.semiBold,
    fontSize: 16,
  },
  filterArea: {
    gap: 12,
  },
  title: {
    color: "#444",
    fontFamily: Fonts.semiBold,
    fontSize: 20,
    lineHeight: 24,
  },
  filterScroll: {
    marginHorizontal: -20,
  },
  filterList: {
    paddingHorizontal: 20,
    gap: 8,
  },
  filter: {
    height: 36,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 100,
    borderWidth: 1,
    borderColor: "#D9D9D9",
  },
  filterSelected: {
    borderColor: Colors.primary[300],
    backgroundColor: Colors.primary[500],
  },
  list: {
    gap: 16,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  plateArea: {
    width: 80,
    height: 70,
    justifyContent: "center",
  },
  carArea: {
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  car: {
    width: 75,
    height: 26.8,
  },
  plate: {
    padding: 1,
    backgroundColor: Colors.primary[500],
  },
  plateInner: {
    height: 26,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    borderWidth: 0.6,
    borderColor: Colors.primary[900],
  },
  plateText: {
    color: Colors.primary[900],
    fontFamily: Fonts.bold,
    fontSize: 16,
  },
  info: {
    height: 70,
    justifyContent: "space-between",
  },
  infoTop: {
    gap: 4,
  },
  cardTitle: {
    color: "#444",
    fontFamily: Fonts.semiBold,
    fontSize: 16,
  },
  detail: {
    color: "#444",
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
  host: {
    color: "#444",
    fontFamily: Fonts.regular,
    fontSize: 12,
  },
  schedule: {
    alignItems: "flex-end",
    gap: 4,
  },
});
