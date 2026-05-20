import { router, Tabs, usePathname } from "expo-router";
import React, { useCallback } from "react";
import { Platform, View } from "react-native";

import { CustomTabBar } from "@/components/CustomTabBar";
import { useColors } from "@/hooks/useColors";

const TAB_ROUTES: Record<string, string> = {
  index: "/(tabs)/",
  medications: "/(tabs)/medications",
  voice: "/(tabs)/medications",
  history: "/(tabs)/history",
  profile: "/(tabs)/profile",
};

export default function TabLayout() {
  const colors = useColors();
  const pathname = usePathname();

  const activeKey = (() => {
    if (pathname === "/" || pathname === "/(tabs)/") return "index";
    if (pathname.includes("medications")) return "medications";
    if (pathname.includes("history")) return "history";
    if (pathname.includes("profile")) return "profile";
    return "index";
  })();

  const handleTabPress = useCallback(
    (key: string) => {
      if (key === "voice") {
        router.push("/telemedicine");
        return;
      }
      const route = TAB_ROUTES[key];
      if (route) router.push(route as any);
    },
    []
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: { display: "none" },
        }}
      >
        <Tabs.Screen name="index" />
        <Tabs.Screen name="medications" />
        <Tabs.Screen name="history" />
        <Tabs.Screen name="profile" />
      </Tabs>
      <CustomTabBar activeTab={activeKey} onTabPress={handleTabPress} />
    </View>
  );
}
