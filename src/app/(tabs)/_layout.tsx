import { Colors, Fonts } from "@/constants/theme";
import { Image } from "expo-image";
import { Tabs } from "expo-router/js-tabs";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.primary[500],
        tabBarInactiveTintColor: "#D9D9D9",
        tabBarStyle: [
          styles.gnb,
          { height: 78 + insets.bottom, paddingBottom: insets.bottom + 4 },
        ],
        tabBarIconStyle: styles.iconBox,
        tabBarLabelStyle: styles.label,
      }}
    >
      <Tabs.Screen
        name="map"
        options={{
          title: "Map",
          tabBarIcon: ({ color }) => (
            <View style={styles.iconBox}>
              <Image
                source={require("@/assets/icon/tab-map.svg")}
                style={styles.icon}
                tintColor={color as string}
              />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: "Chat",
          tabBarIcon: ({ color }) => (
            <View style={styles.iconBox}>
              <Image
                source={require("@/assets/icon/tab-chat.svg")}
                style={styles.icon}
                tintColor={color as string}
              />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="memory"
        options={{
          title: "Memory",
          tabBarIcon: ({ color }) => (
            <View style={styles.iconBox}>
              <Image
                source={require("@/assets/icon/tab-memory.svg")}
                style={styles.icon}
                tintColor={color as string}
              />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <View style={styles.iconBox}>
              <Image
                source={require("@/assets/icon/tab-profile.svg")}
                style={styles.profileIcon}
                tintColor={color as string}
              />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  gnb: {
    paddingTop: 4,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: "#D9D9D9",
    backgroundColor: "#FFFFFF",
  },
  iconBox: {
    width: 30,
    height: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: 30,
    height: 30,
  },
  profileIcon: {
    width: 20,
    height: 17.89,
  },
  label: {
    marginTop: 4,
    fontFamily: Fonts.dosisMedium,
    fontSize: 12,
  },
});
