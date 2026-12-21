import type { Spot } from "@/api/spots";
import type { Hobby } from "@/api/users";
import { PrimaryButton } from "@/components/common/primary-button";
import { Colors, Fonts } from "@/constants/theme";
import { formatSpotDate, formatSpotTime } from "@/lib/spot-format";
import BottomSheet, {
  BottomSheetScrollView,
  TouchableOpacity as SheetTouchable,
} from "@gorhom/bottom-sheet";
import { Ref, useState } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { PlateBadge } from "./plate-badge";

const Touchable = Platform.OS === "web" ? Pressable : SheetTouchable;

export const SHEET_PEEK_HEIGHT = 172;

const SNAP_POINTS = [SHEET_PEEK_HEIGHT, 467];

const TABS = [
  { key: "local", label: "local", title: "Local" },
  { key: "mypin", label: "Mypin", title: "Mypin" },
] as const;

const CATEGORIES = ["All", "Sport", "Food", "Shopping", "Culture"] as const;

const CATEGORY_LABELS: Record<Hobby, string> = {
  SPORT: "Sport",
  FOOD: "Food",
  SHOPPING: "Shopping",
  CULTURE: "Culture",
  ENTERTAINMENT: "Entertainment",
  TRAVEL: "Travel",
  CRAFT: "Craft",
};

type ActivitySheetProps = {
  ref?: Ref<BottomSheet>;
  spots?: Spot[];
  selectedSpot?: Spot | null;
};

export function ActivitySheet({
  ref,
  spots = [],
  selectedSpot = null,
}: ActivitySheetProps) {
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("local");
  const [category, setCategory] =
    useState<(typeof CATEGORIES)[number]>("All");

  const visibleSpots = spots.filter(
    (item) =>
      !!item.plateNumber &&
      (tab === "local" || item.isMine) &&
      (category === "All" || CATEGORY_LABELS[item.category] === category),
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
        {selectedSpot ? (
          <View style={styles.detail}>
            <PlateBadge plateNumber={selectedSpot.plateNumber ?? ""} />
            <View style={styles.detailInfo}>
              <Text style={styles.detailTitle}>
                {CATEGORY_LABELS[selectedSpot.category]}
              </Text>
              {selectedSpot.memberCount !== undefined &&
                selectedSpot.maxMembers !== undefined && (
                  <Text style={styles.members}>
                    <Text style={styles.membersCount}>
                      {selectedSpot.memberCount}/{selectedSpot.maxMembers}
                    </Text>{" "}
                    people
                  </Text>
                )}
              {selectedSpot.startsAt && (
                <View style={styles.schedule}>
                  <Text style={styles.scheduleText}>
                    {formatSpotDate(selectedSpot.startsAt)}
                  </Text>
                  <Text style={styles.scheduleText}>
                    {formatSpotTime(selectedSpot.startsAt)}
                  </Text>
                </View>
              )}
              {!!selectedSpot.placeName && (
                <Text style={styles.scheduleText}>
                  {selectedSpot.placeName}
                </Text>
              )}
              {!!selectedSpot.description && (
                <Text style={styles.description}>
                  {selectedSpot.description}
                </Text>
              )}
            </View>
            {!selectedSpot.isMine &&
              selectedSpot.myRequestStatus !== "ACCEPTED" && (
                <PrimaryButton
                  label={
                    selectedSpot.myRequestStatus
                      ? "Awaiting acceptance"
                      : "Spotto!!"
                  }
                  disabled={!!selectedSpot.myRequestStatus}
                  style={styles.detailButton}
                />
              )}
          </View>
        ) : (
          <>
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
              {visibleSpots.length === 0 && (
                <Text style={styles.empty}>No pins have been registered.</Text>
              )}
              {visibleSpots.map((item) => (
                <View key={item.spotId} style={styles.card}>
                  <PlateBadge
                    plateNumber={item.plateNumber ?? ""}
                    style={styles.plateArea}
                  />
                  <View style={styles.cardInfo}>
                    <Text style={styles.cardTitle}>
                      {CATEGORY_LABELS[item.category]}
                    </Text>
                    {item.memberCount !== undefined &&
                      item.maxMembers !== undefined && (
                        <Text style={styles.detail14}>
                          {item.memberCount}/{item.maxMembers} people
                        </Text>
                      )}
                  </View>
                  {!!item.startsAt && (
                    <View style={styles.cardSchedule}>
                      <Text style={styles.detail14}>
                        {formatSpotDate(item.startsAt)}
                      </Text>
                      <Text style={styles.detail14}>
                        {formatSpotTime(item.startsAt)}
                      </Text>
                      {!!item.placeName && (
                        <Text style={styles.detail14}>{item.placeName}</Text>
                      )}
                    </View>
                  )}
                </View>
              ))}
            </View>
          </>
        )}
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
    gap: 16,
  },
  plateArea: {
    height: 70,
    justifyContent: "center",
  },
  cardTitle: {
    color: "#444",
    fontFamily: Fonts.semiBold,
    fontSize: 16,
  },
  cardInfo: {
    flex: 1,
    gap: 4,
  },
  cardSchedule: {
    alignItems: "flex-end",
    gap: 4,
  },
  detail14: {
    color: "#444",
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
  detail: {
    alignItems: "center",
    gap: 16,
    paddingTop: 8,
  },
  detailInfo: {
    alignItems: "center",
    gap: 4,
  },
  members: {
    color: "#444",
    fontFamily: Fonts.regular,
    fontSize: 16,
  },
  membersCount: {
    fontFamily: Fonts.bold,
  },
  schedule: {
    alignItems: "center",
    gap: 4,
  },
  scheduleText: {
    color: "#999",
    fontFamily: Fonts.regular,
    fontSize: 16,
  },
  description: {
    marginTop: 12,
    color: "#444",
    fontFamily: Fonts.regular,
    fontSize: 14,
    textAlign: "center",
  },
  detailTitle: {
    color: "#444",
    fontFamily: Fonts.semiBold,
    fontSize: 24,
  },
  detailButton: {
    marginTop: 8,
  },
  empty: {
    color: "#444",
    fontFamily: Fonts.regular,
    fontSize: 14,
    textAlign: "center",
  },
});
