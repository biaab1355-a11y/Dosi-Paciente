import React, { useEffect, useRef } from "react";
import {
  Animated,
  Image,
  StyleSheet,
  View,
} from "react-native";
import { useTheme } from "@/context/ThemeContextExport";

interface MascotProps {
  size?: number;
  style?: object;
}

export function Mascot({ size = 120, style }: MascotProps) {
  const { isDark } = useTheme();
  const floatAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -12,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.05,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [floatAnim, scaleAnim]);

  const mascotSource = isDark
    ? require("@/assets/images/mascot_sleep.png")
    : require("@/assets/images/mascot.png");

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ translateY: floatAnim }, { scale: scaleAnim }],
          width: size,
          height: size,
        },
        style,
      ]}
    >
      <Image
        source={mascotSource}
        style={{ width: size, height: size }}
        resizeMode="contain"
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
});
