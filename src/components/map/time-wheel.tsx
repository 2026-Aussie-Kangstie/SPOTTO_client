import { Colors, Fonts } from "@/constants/theme";
import { Image } from "expo-image";
import { useRef, useState } from "react";
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollViewInstance,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { ScrollView } from "react-native-gesture-handler";

const ITEM_HEIGHT = 37;
const VISIBLE_ROWS = 5;
const PADDING = ((VISIBLE_ROWS - 1) / 2) * ITEM_HEIGHT;

function pad(value: number) {
  return String(value).padStart(2, "0");
}

type WheelColumnProps = {
  values: number[];
  value: number;
  onChange: (value: number) => void;
};

function WheelColumn({ values, value, onChange }: WheelColumnProps) {
  const ref = useRef<ScrollViewInstance>(null);
  const [index, setIndex] = useState(() => Math.max(0, values.indexOf(value)));

  const indexAt = (y: number) =>
    Math.min(values.length - 1, Math.max(0, Math.round(y / ITEM_HEIGHT)));

  const select = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const next = indexAt(event.nativeEvent.contentOffset.y);
    if (next === index) return;
    setIndex(next);
    onChange(values[next]);
  };

  return (
    <ScrollView
      ref={ref}
      style={styles.column}
      contentContainerStyle={styles.columnContent}
      showsVerticalScrollIndicator={false}
      nestedScrollEnabled
      snapToInterval={ITEM_HEIGHT}
      decelerationRate="fast"
      scrollEventThrottle={16}
      onLayout={() =>
        ref.current?.scrollTo({ y: index * ITEM_HEIGHT, animated: false })
      }
      onScroll={select}
      onMomentumScrollEnd={select}
    >
      {values.map((item, i) => (
        <View key={item} style={styles.item}>
          <Text style={[styles.itemText, i === index && styles.itemSelected]}>
            {pad(item)}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const HOURS = Array.from({ length: 24 }, (_, i) => i);
const ROWS = Array.from({ length: VISIBLE_ROWS }, (_, i) => i);
const CENTER_ROW = (VISIBLE_ROWS - 1) / 2;

type TimeWheelProps = {
  hour: number;
  minute: number;
  minuteStep: number;
  onChange: (hour: number, minute: number) => void;
};

export function TimeWheel({ hour, minute, minuteStep, onChange }: TimeWheelProps) {
  const minutes = Array.from(
    { length: 60 / minuteStep },
    (_, i) => i * minuteStep,
  );

  return (
    <View style={styles.wheel}>
      <View style={styles.band} />
      <WheelColumn
        values={HOURS}
        value={hour}
        onChange={(next) => onChange(next, minute)}
      />
      <View style={styles.colons}>
        {ROWS.map((row) => (
          <View key={row} style={styles.item}>
            <Image
              source={
                row === CENTER_ROW
                  ? require("@/assets/icon/icon-colon-dark.svg")
                  : require("@/assets/icon/icon-colon-gray.svg")
              }
              style={styles.colon}
            />
          </View>
        ))}
      </View>
      <WheelColumn
        values={minutes}
        value={minute}
        onChange={(next) => onChange(hour, next)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wheel: {
    height: ITEM_HEIGHT * VISIBLE_ROWS,
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#D9D9D9",
    borderRadius: 24,
    backgroundColor: "#FFF",
    overflow: "hidden",
  },
  band: {
    pointerEvents: "none",
    position: "absolute",
    left: 0,
    right: 0,
    top: PADDING,
    height: ITEM_HEIGHT,
    backgroundColor: Colors.primary[300],
  },
  column: {
    flex: 1,
    height: ITEM_HEIGHT * VISIBLE_ROWS,
  },
  columnContent: {
    paddingVertical: PADDING,
  },
  item: {
    height: ITEM_HEIGHT,
    alignItems: "center",
    justifyContent: "center",
  },
  itemText: {
    color: "#999",
    fontFamily: Fonts.medium,
    fontSize: 24,
  },
  itemSelected: {
    color: "#444",
  },
  colons: {
    pointerEvents: "none",
  },
  colon: {
    width: 3.30469,
    height: 12.5742,
  },
});
