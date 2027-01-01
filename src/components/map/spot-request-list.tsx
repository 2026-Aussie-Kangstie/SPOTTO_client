import { ApiError } from "@/api/client";
import {
  getSpotRequests,
  ReceivedRequest,
  respondToRequest,
} from "@/api/spots";
import { Colors, Fonts } from "@/constants/theme";
import { useCallback, useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SheetTouchable as Touchable } from "./sheet-touchable";

const REFRESH_MS = 15000;

type SpotRequestListProps = {
  spotId: number;
  onResponded?: () => void;
};

function errorMessage(error: unknown) {
  if (error instanceof ApiError) return error.message;
  return "Something went wrong. Please try again.";
}

export function SpotRequestList({ spotId, onResponded }: SpotRequestListProps) {
  const [requests, setRequests] = useState<ReceivedRequest[]>([]);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    const response = await getSpotRequests(spotId);
    setRequests(response.requests);
  }, [spotId]);

  useEffect(() => {
    const run = () => load().catch((e) => setError(errorMessage(e)));
    run();
    const timer = setInterval(run, REFRESH_MS);
    return () => clearInterval(timer);
  }, [load]);

  const respond = async (
    requestId: number,
    status: "ACCEPTED" | "REJECTED",
  ) => {
    setBusyId(requestId);
    setError("");
    try {
      await respondToRequest(spotId, requestId, status);
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusyId(null);
      load().catch(() => {});
      onResponded?.();
    }
  };

  const pending = requests.filter((item) => item.status === "PENDING");
  if (pending.length === 0 && !error) return null;

  return (
    <View style={styles.wrap}>
      {!!error && <Text style={styles.error}>{error}</Text>}
      {pending.map((item) => (
        <View key={item.requestId} style={styles.row}>
          <Text style={styles.nickname} numberOfLines={1}>
            {item.user.nickname || item.user.plateNumber || "Guest"}
          </Text>
          <View style={styles.actions}>
            <Touchable
              accessibilityRole="button"
              disabled={busyId === item.requestId}
              style={[styles.button, styles.reject]}
              onPress={() => respond(item.requestId, "REJECTED")}
            >
              <Text style={styles.buttonText}>Reject</Text>
            </Touchable>
            <Touchable
              accessibilityRole="button"
              disabled={busyId === item.requestId}
              style={[styles.button, styles.accept]}
              onPress={() => respond(item.requestId, "ACCEPTED")}
            >
              <Text style={styles.buttonText}>Accept</Text>
            </Touchable>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignSelf: "stretch",
    overflow: "hidden",
    borderRadius: 4,
  },
  error: {
    color: "#FF6435",
    fontFamily: Fonts.medium,
    fontSize: 12,
    padding: 8,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 8,
    backgroundColor: "#FEFEFE",
    borderBottomWidth: 1,
    borderBottomColor: "#D9D9D9",
  },
  nickname: {
    flex: 1,
    color: "#444",
    fontFamily: Fonts.dosisSemiBold,
    fontSize: 16,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  button: {
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  reject: {
    backgroundColor: "#D9D9D9",
  },
  accept: {
    backgroundColor: Colors.primary[500],
  },
  buttonText: {
    color: "#444",
    fontFamily: Fonts.dosisMedium,
    fontSize: 12,
  },
});
