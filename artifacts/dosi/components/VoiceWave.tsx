import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { useColors } from "@/hooks/useColors";

interface VoiceWaveProps {
  isPlaying: boolean;
  color?: string;
  barCount?: number;
  height?: number;
}

export function VoiceWave({
  isPlaying,
  color,
  barCount = 5,
  height = 24,
}: VoiceWaveProps) {
  const colors = useColors();
  const barColor = color ?? colors.primaryForeground;
  const anims = useRef(
    Array.from({ length: barCount }, () => new Animated.Value(0.3))
  ).current;

  useEffect(() => {
    if (!isPlaying) {
      anims.forEach((a) => {
        Animated.spring(a, { toValue: 0.3, useNativeDriver: true, speed: 20 }).start();
      });
      return;
    }
    const loops = anims.map((anim, i) => {
      const delay = i * 80;
      return Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(anim, {
            toValue: 1,
            duration: 350,
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 0.3,
            duration: 350,
            useNativeDriver: true,
          }),
        ])
      );
    });
    loops.forEach((l) => l.start());
    return () => loops.forEach((l) => l.stop());
  }, [isPlaying, anims]);

  return (
    <View style={[styles.container, { height }]}>
      {anims.map((anim, i) => (
        <Animated.View
          key={i}
          style={[
            styles.bar,
            {
              backgroundColor: barColor,
              height,
              transform: [{ scaleY: anim }],
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  bar: {
    width: 3,
    borderRadius: 2,
  },
});
