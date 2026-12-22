import { ApiError } from "@/api/client";
import { requestSpot, Spot } from "@/api/spots";
import { PrimaryButton } from "@/components/common/primary-button";
import { Fonts } from "@/constants/theme";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SpotChatButton } from "./spot-chat-button";

type SpotRequestButtonProps = {
  spot: Spot;
  onRequested?: () => void;
};

function errorMessage(error: unknown) {
  if (error instanceof ApiError) return error.message;
  return "Something went wrong. Please try again.";
}

export function SpotRequestButton({ spot, onRequested }: SpotRequestButtonProps) {
  const [requestedStatus, setRequestedStatus] = useState<string | null>(null);
  const [requestedRoomId, setRequestedRoomId] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const status = spot.myRequestStatus ?? requestedStatus;
  const roomId = spot.roomId ?? requestedRoomId;
  if (status === "ACCEPTED") {
    return roomId ? <SpotChatButton roomId={roomId} /> : null;
  }

  const submit = async () => {
    setSubmitting(true);
    setError("");
    try {
      const result = await requestSpot(spot.spotId);
      setRequestedStatus(result.status);
      setRequestedRoomId(result.roomId);
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setSubmitting(false);
      onRequested?.();
    }
  };

  return (
    <View style={styles.wrap}>
      {!!error && <Text style={styles.error}>{error}</Text>}
      <PrimaryButton
        label={status ? "Awaiting acceptance" : "Spotto!!"}
        disabled={!!status || submitting}
        onPress={submit}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignSelf: "stretch",
    marginTop: 8,
    gap: 8,
  },
  error: {
    color: "#FF6435",
    fontFamily: Fonts.medium,
    fontSize: 12,
    textAlign: "center",
  },
});
