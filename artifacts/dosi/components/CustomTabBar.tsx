import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useRef } from "react";
import {
  Animated,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";

interface Tab {
  key: string;
  label: string;
  icon: keyof typeof Feather.glyphMap;
}

const TABS: Tab[] = [
  { key: "index", label: "Início", icon: "home" },
  { key: "medications", label: "Medicamentos", icon: "package" },
  { key: "voice", label: "Voz", icon: "mic" },
  { key: "history", label: "Histórico", icon: "clock" },
  { key: "profile", label: "Perfil", icon: "user" },
];

interface CustomTabBarProps {
  activeTab: string;
  onTabPress: (key: string) => void;
}

export function CustomTabBar({ activeTab, onTabPress }: CustomTabBarProps) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const micScale = useRef(new Animated.Value(1)).current;

  const handleMicPressIn = () => {
    Animated.spring(micScale, {
      toValue: 0.92,
      useNativeDriver: true,
      speed: 50,
    }).start();
  };

  const handleMicPressOut = () => {
    Animated.spring(micScale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
    }).start();
  };

  const bottomPad =
    Platform.OS === "web" ? 34 : Math.max(insets.bottom, 16);

  return (
    <View
      style={[
        styles.container,
        {
          paddingBottom: bottomPad,
          backgroundColor: colors.tabBar,
          borderTopColor: colors.tabBarBorder,
          shadowColor: colors.purple,
        },
      ]}
    >
      {TABS.map((tab) => {
        const isActive = activeTab === tab.key;
        const isVoice = tab.key === "voice";

        if (isVoice) {
          return (
            <Animated.View
              key={tab.key}
              style={[styles.micWrapper, { transform: [{ scale: micScale }] }]}
            >
              <TouchableOpacity
                onPress={() => onTabPress(tab.key)}
                onPressIn={handleMicPressIn}
                onPressOut={handleMicPressOut}
                activeOpacity={0.85}
              >
                <LinearGradient
                  colors={["#A855F7", "#7B2FBE"]}
                  style={styles.micButton}
                >
                  <Feather name="mic" size={26} color="#fff" />
                </LinearGradient>
              </TouchableOpacity>
            </Animated.View>
          );
        }

        return (
          <TouchableOpacity
            key={tab.key}
            style={styles.tabItem}
            onPress={() => onTabPress(tab.key)}
            activeOpacity={0.7}
          >
            <Feather
              name={tab.icon}
              size={22}
              color={isActive ? colors.purple : colors.mutedForeground}
            />
            <Text
              style={[
                styles.tabLabel,
                {
                  color: isActive ? colors.purple : colors.mutedForeground,
                  fontWeight: isActive ? "700" : "500",
                },
              ]}
            >
              {tab.label}
            </Text>
            {isActive && (
              <View
                style={[styles.activeDot, { backgroundColor: colors.purple }]}
              />
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 12,
    paddingHorizontal: 8,
    borderTopWidth: 1,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 20,
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 4,
    gap: 3,
  },
  tabLabel: {
    fontSize: 10,
    letterSpacing: 0.1,
  },
  activeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginTop: 1,
  },
  micWrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    marginTop: -28,
  },
  micButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#7B2FBE",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5,
    shadowRadius: 14,
    elevation: 12,
  },
});
