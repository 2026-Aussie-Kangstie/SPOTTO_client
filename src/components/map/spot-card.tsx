import type { Spot } from "@/api/spots";
import { Fonts } from "@/constants/theme";
import {
  CATEGORY_LABELS,
  formatSpotDate,
  formatSpotTimeRange,
} from "@/lib/spot-format";
import { StyleSheet, Text, View } from "react-native";
import { PlateBadge } from "./plate-badge";

export function SpotCard({ spot }: { spot: Spot }) {
  return (
    <View style={styles.card}>
      <View style={styles.plateBox}>
        <PlateBadge plateNumber={spot.plateNumber ?? ""} />
      </View>
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {spot.title || CATEGORY_LABELS[spot.category]}
        </Text>
        {spot.memberCount !== undefined && spot.maxMembers !== undefined && (
          <Text style={styles.detail}>
            {spot.memberCount}/{spot.maxMembers} people
          </Text>
        )}
        {!!spot.host?.nickname && (
          <Text style={styles.nickname} numberOfLines={1}>
            {spot.host.nickname}
          </Text>
        )}
      </View>
      {!!spot.startsAt && (
        <View style={styles.schedule}>
          <Text style={styles.detail}>{formatSpotDate(spot.startsAt)}</Text>
          <Text style={styles.detail}>
            {formatSpotTimeRange(spot.startsAt, spot.endsAt)}
          </Text>
          {!!spot.placeName && (
            <Text style={styles.detail}>{spot.placeName}</Text>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  plateBox: {
    paddingHorizontal: 8,
    paddingBottom: 8,
    borderWidth: 1,
    borderColor: "#D9D9D9",
    borderRadius: 4,
  },
  info: {
    flex: 1,
    gap: 4,
  },
  title: {
    color: "#444",
    fontFamily: Fonts.dosisSemiBold,
    fontSize: 16,
  },
  schedule: {
    alignItems: "flex-end",
    gap: 4,
  },
  nickname: {
    color: "#444",
    fontFamily: Fonts.dosisMedium,
    fontSize: 12,
  },
  detail: {
    color: "#444",
    fontFamily: Fonts.dosisMedium,
    fontSize: 14,
  },
});
