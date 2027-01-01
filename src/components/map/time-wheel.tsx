import { Colors, Fonts } from "@/constants/theme";
import { Image } from "expo-image";
import { useEffect, useRef, useState } from "react";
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
  isDisabled: (value: number) => boolean;
  nearest: (value: number) => number;
  onChange: (value: number) => void;
};

function WheelColumn({
  values,
  value,
  isDisabled,
  nearest,
  onChange,
}: WheelColumnProps) {
  const ref = useRef<ScrollViewInstance>(null);
  const [index, setIndex] = useState(() => Math.max(0, values.indexOf(value)));
  const indexRef = useRef(index);
  const draggingRef = useRef(false);

  useEffect(() => {
    const target = values.indexOf(value);
    if (draggingRef.current || target < 0 || target === indexRef.current) {
      return;
    }
    indexRef.current = target;
    ref.current?.scrollTo({ y: target * ITEM_HEIGHT, animated: true });
  }, [values, value]);

  const indexAt = (y: number) =>
    Math.min(values.length - 1, Math.max(0, Math.round(y / ITEM_HEIGHT)));

  const select = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const next = indexAt(event.nativeEvent.contentOffset.y);
    if (next === indexRef.current) return;
    indexRef.current = next;
    setIndex(next);
    onChange(values[next]);
  };

  const settle = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    draggingRef.current = false;
    select(event);
    const target = values.indexOf(nearest(values[indexRef.current]));
    if (target >= 0 && target !== indexRef.current) {
      indexRef.current = target;
      setIndex(target);
      onChange(values[target]);
    }
    const y = indexRef.current * ITEM_HEIGHT;
    if (Math.abs(event.nativeEvent.contentOffset.y - y) > 1) {
      ref.current?.scrollTo({ y, animated: true });
    }
  };

  const endDrag = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (!event.nativeEvent.velocity?.y) settle(event);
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
        ref.current?.scrollTo({
          y: indexRef.current * ITEM_HEIGHT,
          animated: false,
        })
      }
      onScroll={select}
      onScrollBeginDrag={() => {
        draggingRef.current = true;
      }}
      onScrollEndDrag={endDrag}
      onMomentumScrollEnd={settle}
    >
      {values.map((item, i) => (
        <View key={item} style={styles.item}>
          <Text
            style={[
              styles.itemText,
              i === index && styles.itemSelected,
              isDisabled(item) && styles.itemDisabled,
            ]}
          >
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
  value: number;
  min: number;
  max: number;
  minuteStep: number;
  onChange: (value: number) => void;
};

export function TimeWheel({
  value,
  min,
  max,
  minuteStep,
  onChange,
}: TimeWheelProps) {
  const [minutes] = useState(() =>
    Array.from({ length: 60 / minuteStep }, (_, i) => i * minuteStep),
  );
  const hour = Math.floor(value / 60);
  const minute = value % 60;

  const change = (nextHour: number, nextMinute: number) => {
    const next = nextHour * 60 + nextMinute;
    onChange(Math.min(max, Math.max(min, next)));
  };

  return (
    <View style={styles.wheel}>
      <View style={styles.band} />
      <WheelColumn
        values={HOURS}
        value={hour}
        isDisabled={(item) =>
          item * 60 + 60 - minuteStep < min || item * 60 > max
        }
        nearest={(item) =>
          Math.floor(Math.min(max, Math.max(min, item * 60 + minute)) / 60)
        }
        onChange={(next) => change(next, minute)}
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
        isDisabled={(item) => hour * 60 + item < min || hour * 60 + item > max}
        nearest={(item) =>
          Math.min(max, Math.max(min, hour * 60 + item)) - hour * 60
        }
        onChange={(next) => change(hour, next)}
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
    fontFamily: Fonts.dosisSemiBold,
    fontSize: 24,
  },
  itemSelected: {
    color: "#444",
  },
  itemDisabled: {
    color: "#D9D9D9",
  },
  colons: {
    pointerEvents: "none",
  },
  colon: {
    width: 3.30469,
    height: 12.5742,
  },
});
