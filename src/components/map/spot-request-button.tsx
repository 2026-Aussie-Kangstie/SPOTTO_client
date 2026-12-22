import { ApiError } from "@/api/client";
import { cancelSpotRequest, requestSpot, Spot } from "@/api/spots";
import { ConfirmModal } from "@/components/common/confirm-modal";
import { PrimaryButton } from "@/components/common/primary-button";
import { Fonts } from "@/constants/theme";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

type SpotRequestButtonProps = {
  spot: Spot;
  onRequested?: () => void;
};

function errorMessage(error: unknown) {
  if (error instanceof ApiError) return error.message;
  return "Something went wrong. Please try again.";
}

export function SpotRequestButton({
  spot,
  onRequested,
}: SpotRequestButtonProps) {
  const [localStatus, setLocalStatus] = useState<string | null | undefined>(
    undefined,
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [cancelOpen, setCancelOpen] = useState(false);

  const status =
    localStatus === undefined ? (spot.myRequestStatus ?? null) : localStatus;
  if (status === "ACCEPTED") return null;

  const submit = async () => {
    setSubmitting(true);
    setError("");
    try {
      const result = await requestSpot(spot.spotId);
      setLocalStatus(result.status);
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setSubmitting(false);
      onRequested?.();
    }
  };

  const cancelRequest = async () => {
    setCancelOpen(false);
    setSubmitting(true);
    setError("");
    try {
      await cancelSpotRequest(spot.spotId);
      setLocalStatus(null);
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
        disabled={submitting}
        onPress={status ? () => setCancelOpen(true) : submit}
        style={status ? styles.awaiting : undefined}
      />
      <ConfirmModal
        visible={cancelOpen}
        message={"Do you want to cancel\nthe group Spotto?"}
        confirmLabel="cancel"
        onClose={() => setCancelOpen(false)}
        onConfirm={cancelRequest}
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
  awaiting: {
    backgroundColor: "#D9D9D9",
  },
  error: {
    color: "#FF6435",
    fontFamily: Fonts.medium,
    fontSize: 12,
    textAlign: "center",
  },
});
