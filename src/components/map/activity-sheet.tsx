import type { Place, Spot } from "@/api/spots";
import { Colors, Fonts } from "@/constants/theme";
import {
  CATEGORY_LABELS,
  formatSpotDate,
  formatSpotTimeRange,
} from "@/lib/spot-format";
import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { Ref, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { PlacePanel } from "./place-panel";
import { PlateBadge } from "./plate-badge";
import { SheetTouchable as Touchable } from "./sheet-touchable";
import { SpotCard } from "./spot-card";
import { SpotForm } from "./spot-form";
import { SpotChatButton } from "./spot-chat-button";
import { SpotRequestButton } from "./spot-request-button";
import { SpotRequestList } from "./spot-request-list";

export const SHEET_PEEK_HEIGHT = 172;
export const SHEET_HALF_HEIGHT = 467;

const SNAP_POINTS = [SHEET_PEEK_HEIGHT, SHEET_HALF_HEIGHT, "90%"];

const TABS = [
  { key: "local", label: "local", title: "Local" },
  { key: "mypin", label: "Mypin", title: "Mypin" },
] as const;

const CATEGORIES = ["All", ...Object.values(CATEGORY_LABELS)];

type ActivitySheetProps = {
  ref?: Ref<BottomSheet>;
  spots?: Spot[];
  selectedSpot?: Spot | null;
  selectedPlace?: Place | null;
  placeSpots?: Spot[];
  registering?: boolean;
  onRegister?: () => void;
  onCreated?: (spotId: number) => void;
  onSelectSpot?: (spotId: number) => void;
  onRequested?: () => void;
};

export function ActivitySheet({
  ref,
  spots = [],
  selectedSpot = null,
  selectedPlace = null,
  placeSpots = [],
  registering = false,
  onRegister,
  onCreated,
  onSelectSpot,
  onRequested,
}: ActivitySheetProps) {
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("local");
  const [category, setCategory] = useState("All");

  const visibleSpots = spots.filter(
    (item) =>
      !!item.plateNumber &&
      (tab === "local" ||
        item.isMine ||
        (!!item.myRequestStatus && item.myRequestStatus !== "REJECTED")) &&
      (tab === "mypin" ||
        category === "All" ||
        CATEGORY_LABELS[item.category] === category),
  );

  const postedSpots = visibleSpots.filter((item) => item.isMine);
  const requestedSpots = visibleSpots.filter((item) => !item.isMine);

  return (
    <BottomSheet
      ref={ref}
      index={0}
      snapPoints={SNAP_POINTS}
      enableDynamicSizing={false}
      keyboardBehavior="interactive"
      keyboardBlurBehavior="restore"
      android_keyboardInputMode="adjustResize"
      backgroundStyle={styles.background}
      handleIndicatorStyle={styles.grabber}
    >
      <BottomSheetScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {selectedPlace && registering ? (
          <SpotForm
            key={selectedPlace.placeId}
            place={selectedPlace}
            onCreated={onCreated}
          />
        ) : selectedPlace ? (
          <PlacePanel
            place={selectedPlace}
            spots={placeSpots}
            onAdd={onRegister}
            onSelectSpot={onSelectSpot}
          />
        ) : selectedSpot ? (
          <View style={styles.detail}>
            <View style={styles.plateBox}>
              <PlateBadge plateNumber={selectedSpot.plateNumber ?? ""} />
            </View>
            <View style={styles.detailInfo}>
              {!!selectedSpot.host?.nickname && (
                <Text style={styles.hostName}>
                  {selectedSpot.host.nickname}
                </Text>
              )}
              <Text style={styles.detailTitle}>
                {selectedSpot.title || CATEGORY_LABELS[selectedSpot.category]}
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
                    {formatSpotDate(selectedSpot.startsAt).toUpperCase()}
                  </Text>
                  <Text style={styles.scheduleText}>
                    {formatSpotTimeRange(
                      selectedSpot.startsAt,
                      selectedSpot.endsAt,
                    )}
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
            {selectedSpot.isMine && !!selectedSpot.roomId && (
              <SpotChatButton roomId={selectedSpot.roomId} />
            )}
            {!selectedSpot.isMine && (
              <SpotRequestButton
                key={selectedSpot.spotId}
                spot={selectedSpot}
                onRequested={onRequested}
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
              {tab === "local" && (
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
              )}
            </View>

            {tab === "local" ? (
              <View style={styles.list}>
                {visibleSpots.length === 0 && (
                  <Text style={styles.empty}>No pins have been registered.</Text>
                )}
                {visibleSpots.map((item) => (
                  <Touchable
                    key={item.spotId}
                    accessibilityRole="button"
                    onPress={() => onSelectSpot?.(item.spotId)}
                  >
                    <SpotCard spot={item} />
                  </Touchable>
                ))}
              </View>
            ) : (
              <View style={styles.sections}>
                {visibleSpots.length === 0 && (
                  <Text style={styles.empty}>No pins have been registered.</Text>
                )}
                {postedSpots.length > 0 && (
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Posted by me</Text>
                    <View style={styles.list}>
                      {postedSpots.map((item) => (
                        <View key={item.spotId} style={styles.postedItem}>
                          <Touchable
                            accessibilityRole="button"
                            onPress={() => onSelectSpot?.(item.spotId)}
                          >
                            <SpotCard spot={item} />
                          </Touchable>
                          <SpotRequestList
                            spotId={item.spotId}
                            onResponded={onRequested}
                          />
                        </View>
                      ))}
                    </View>
                  </View>
                )}
                {requestedSpots.length > 0 && (
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Spotto pin</Text>
                    <View style={styles.list}>
                      {requestedSpots.map((item) => (
                        <Touchable
                          key={item.spotId}
                          accessibilityRole="button"
                          onPress={() => onSelectSpot?.(item.spotId)}
                        >
                          <SpotCard spot={item} />
                        </Touchable>
                      ))}
                    </View>
                  </View>
                )}
              </View>
            )}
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
  sections: {
    gap: 20,
  },
  section: {
    gap: 20,
  },
  sectionTitle: {
    color: "#444",
    fontFamily: Fonts.semiBold,
    fontSize: 16,
  },
  postedItem: {
    gap: 12,
  },
  plateBox: {
    paddingHorizontal: 8,
    paddingBottom: 8,
    borderWidth: 1,
    borderColor: "#D9D9D9",
    borderRadius: 4,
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
  hostName: {
    color: "#666",
    fontFamily: Fonts.regular,
    fontSize: 16,
  },
  detailTitle: {
    color: "#444",
    fontFamily: Fonts.semiBold,
    fontSize: 24,
  },
  empty: {
    color: "#444",
    fontFamily: Fonts.regular,
    fontSize: 14,
    textAlign: "center",
  },
});
