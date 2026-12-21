import { ApiError } from "@/api/client";
import { createSpot, Place } from "@/api/spots";
import type { Hobby } from "@/api/users";
import { PrimaryButton } from "@/components/common/primary-button";
import { Colors, Fonts } from "@/constants/theme";
import {
  CATEGORY_LABELS,
  formatInputDateTime,
  parseInputDateTime,
} from "@/lib/spot-format";
import { Image } from "expo-image";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SheetTextInput, SheetTouchable } from "./sheet-touchable";

const CATEGORIES = Object.keys(CATEGORY_LABELS) as Hobby[];
const MIN_MEMBERS = 2;
const MAX_MEMBERS = 20;
const DISABLED_COLOR = "#D9D9D9";
const HOUR = 60 * 60 * 1000;

type SpotFormProps = {
  place: Place;
  onCreated?: (spotId: number) => void;
};

function errorMessage(error: unknown) {
  if (error instanceof ApiError) {
    if (error.status === 409) return "You already have an active spot.";
    if (error.status === 400 && /plate/i.test(error.message)) {
      return "Register your license plate first.";
    }
    return error.message;
  }
  return "Something went wrong. Please try again.";
}

export function SpotForm({ place, onCreated }: SpotFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<Hobby | null>(null);
  const [maxMembers, setMaxMembers] = useState(MIN_MEMBERS);
  const [startText, setStartText] = useState(() =>
    formatInputDateTime(new Date(Date.now() + HOUR)),
  );
  const [endText, setEndText] = useState(() =>
    formatInputDateTime(new Date(Date.now() + 2 * HOUR)),
  );
  const [autoAccept, setAutoAccept] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    if (!category) return;
    const startsAt = parseInputDateTime(startText);
    const endsAt = parseInputDateTime(endText);
    if (!startsAt || !endsAt) {
      setError("Enter the time as YYYY-MM-DD HH:mm.");
      return;
    }
    if (startsAt.getTime() <= Date.now()) {
      setError("Start time must be in the future.");
      return;
    }
    if (endsAt.getTime() <= startsAt.getTime()) {
      setError("End time must be after start time.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const { spotId } = await createSpot({
        category,
        placeId: place.placeId,
        startsAt: startsAt.toISOString(),
        endsAt: endsAt.toISOString(),
        title: title.trim(),
        maxMembers,
        description: description.trim() || undefined,
        autoAccept,
      });
      onCreated?.(spotId);
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.form}>
      <View style={styles.fields}>
        <View style={styles.field}>
          <Text style={styles.label}>location</Text>
          <View style={styles.placeText}>
            <Text style={styles.placeName}>{place.name}</Text>
            {!!place.address && (
              <Text style={styles.address}>{place.address}</Text>
            )}
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Title</Text>
          <SheetTextInput
            style={styles.input}
            placeholder="Write a memo."
            placeholderTextColor="#888"
            maxLength={50}
            value={title}
            onChangeText={setTitle}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Description</Text>
          <SheetTextInput
            style={[styles.input, styles.multiline]}
            placeholder="Write a Description"
            placeholderTextColor="#888"
            multiline
            maxLength={500}
            textAlignVertical="top"
            value={description}
            onChangeText={setDescription}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Category</Text>
          <View style={styles.chips}>
            {CATEGORIES.map((item) => (
              <SheetTouchable
                key={item}
                accessibilityRole="button"
                accessibilityState={{ selected: category === item }}
                style={[styles.chip, category === item && styles.chipSelected]}
                onPress={() => setCategory(item)}
              >
                <Text style={styles.chipText}>{CATEGORY_LABELS[item]}</Text>
              </SheetTouchable>
            ))}
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Start</Text>
          <SheetTextInput
            style={styles.input}
            placeholder="YYYY-MM-DD HH:mm"
            placeholderTextColor="#888"
            keyboardType="numbers-and-punctuation"
            maxLength={16}
            value={startText}
            onChangeText={setStartText}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>End</Text>
          <SheetTextInput
            style={styles.input}
            placeholder="YYYY-MM-DD HH:mm"
            placeholderTextColor="#888"
            keyboardType="numbers-and-punctuation"
            maxLength={16}
            value={endText}
            onChangeText={setEndText}
          />
        </View>

        <View style={[styles.field, styles.seaterField]}>
          <Text style={styles.label}>Seater</Text>
          <View style={styles.stepper}>
            <SheetTouchable
              accessibilityRole="button"
              accessibilityLabel="Decrease"
              disabled={maxMembers <= MIN_MEMBERS}
              onPress={() => setMaxMembers((n) => Math.max(MIN_MEMBERS, n - 1))}
            >
              <Image
                source={require("@/assets/icon/icon-minus-20.svg")}
                tintColor={maxMembers <= MIN_MEMBERS ? DISABLED_COLOR : undefined}
                style={styles.stepIcon}
              />
            </SheetTouchable>
            <Text style={styles.stepValue}>{maxMembers}</Text>
            <SheetTouchable
              accessibilityRole="button"
              accessibilityLabel="Increase"
              disabled={maxMembers >= MAX_MEMBERS}
              onPress={() => setMaxMembers((n) => Math.min(MAX_MEMBERS, n + 1))}
            >
              <Image
                source={require("@/assets/icon/icon-plus-20.svg")}
                tintColor={maxMembers >= MAX_MEMBERS ? DISABLED_COLOR : undefined}
                style={styles.stepIcon}
              />
            </SheetTouchable>
          </View>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Auto accept</Text>
          <SheetTouchable
            accessibilityRole="switch"
            accessibilityState={{ checked: autoAccept }}
            style={[styles.toggle, autoAccept && styles.toggleOn]}
            onPress={() => setAutoAccept((value) => !value)}
          >
            <View style={styles.knob} />
          </SheetTouchable>
        </View>
      </View>

      <View style={styles.submit}>
        {!!error && <Text style={styles.error}>{error}</Text>}
        <PrimaryButton
          label="Registration"
          disabled={!category || !title.trim() || submitting}
          onPress={submit}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    paddingTop: 14,
    gap: 32,
  },
  fields: {
    gap: 40,
  },
  field: {
    gap: 8,
  },
  label: {
    color: "#444",
    fontFamily: Fonts.medium,
    fontSize: 14,
  },
  placeText: {
    gap: 4,
  },
  placeName: {
    color: "#444",
    fontFamily: Fonts.semiBold,
    fontSize: 20,
  },
  address: {
    color: "#999",
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
  input: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#D9D9D9",
    borderRadius: 12,
    backgroundColor: "#FFF",
    color: "#444",
    fontFamily: Fonts.medium,
    fontSize: 16,
    outlineWidth: 0,
  },
  multiline: {
    height: 100,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    height: 36,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 100,
    borderWidth: 1,
    borderColor: "#D9D9D9",
    backgroundColor: "#FFF",
  },
  chipSelected: {
    borderColor: Colors.primary[300],
    backgroundColor: Colors.primary[500],
  },
  chipText: {
    color: "#444",
    fontFamily: Fonts.semiBold,
    fontSize: 16,
  },
  seaterField: {
    width: 175,
  },
  stepper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    borderWidth: 1,
    borderColor: "#D9D9D9",
    borderRadius: 12,
  },
  stepIcon: {
    width: 20,
    height: 20,
  },
  stepValue: {
    color: Colors.primary[500],
    fontFamily: Fonts.medium,
    fontSize: 32,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  toggle: {
    width: 69,
    padding: 3,
    borderRadius: 75,
    backgroundColor: "#D9D9D9",
    alignItems: "flex-start",
  },
  toggleOn: {
    backgroundColor: Colors.primary[500],
    alignItems: "flex-end",
  },
  knob: {
    width: 27,
    height: 27,
    borderRadius: 75,
    backgroundColor: "#FFF",
  },
  submit: {
    gap: 8,
  },
  error: {
    color: "#FF6435",
    fontFamily: Fonts.medium,
    fontSize: 12,
    textAlign: "center",
  },
});
