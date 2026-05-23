import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useRef } from "react";
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSpeechContext } from "@/context/SpeechContext";
import { VoiceWave } from "@/components/VoiceWave";
import { useColors } from "@/hooks/useColors";

interface VoiceButtonProps {
  text: string;
  label: string;
  gradColors?: readonly [string, string, ...string[]];
  glowColor?: string;
  style?: object;
  size?: "normal" | "small";
}

export function VoiceButton({
  text,
  label,
  gradColors,
  glowColor,
  style,
  size = "normal",
}: VoiceButtonProps) {
  const colors = useColors();
  const { state, speak, pause, resume, stop, currentText } = useSpeechContext();
  const isThisPlaying = state === "playing" && currentText === text;
  const isThisPaused = state === "paused" && currentText === text;
  const isActive = isThisPlaying || isThisPaused;
  const scale = useRef(new Animated.Value(1)).current;

  const gc = gradColors ?? (["#9333EA", "#7B2FBE"] as const);
  const glow = glowColor ?? "#7B2FBE";

  const handlePress = () => {
    if (isThisPlaying) {
      pause();
    } else if (isThisPaused) {
      resume();
    } else {
      speak(text);
    }
  };

  const handlePressIn = () =>
    Animated.spring(scale, { toValue: 0.96, useNativeDriver: true, speed: 50 }).start();
  const handlePressOut = () =>
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 50 }).start();

  if (size === "small") {
    return (
      <Animated.View style={[{ transform: [{ scale }] }, style]}>
        <TouchableOpacity
          onPress={handlePress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          activeOpacity={0.8}
          style={[
            styles.smallBtn,
            {
              backgroundColor: isActive ? colors.purple : colors.secondary,
              shadowColor: isActive ? colors.purple : "transparent",
            },
          ]}
        >
          {isThisPlaying ? (
            <VoiceWave isPlaying height={14} barCount={3} color={isActive ? "#fff" : colors.purple} />
          ) : (
            <Feather
              name={isThisPaused ? "play" : "volume-2"}
              size={14}
              color={isActive ? "#fff" : colors.purple}
            />
          )}
        </TouchableOpacity>
      </Animated.View>
    );
  }

  return (
    <Animated.View
      style={[
        styles.wrapper,
        {
          shadowColor: glow,
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.45,
          shadowRadius: 16,
          elevation: 10,
        },
        { transform: [{ scale }] },
        style,
      ]}
    >
      <TouchableOpacity
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.9}
        style={styles.touchable}
      >
        <LinearGradient
          colors={gc}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradient}
        >
          {isThisPlaying ? (
            <>
              <VoiceWave isPlaying height={20} barCount={5} color="#fff" />
              <Text style={styles.label}>{label}</Text>
              <TouchableOpacity
                onPress={stop}
                style={styles.stopBtn}
                activeOpacity={0.8}
              >
                <Feather name="square" size={14} color="#fff" />
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Feather
                name={isThisPaused ? "play" : "volume-2"}
                size={18}
                color="#fff"
                style={styles.icon}
              />
              <Text style={styles.label}>
                {isThisPaused ? "Continuar" : label}
              </Text>
              {isThisPaused && (
                <TouchableOpacity
                  onPress={stop}
                  style={styles.stopBtn}
                  activeOpacity={0.8}
                >
                  <Feather name="square" size={14} color="#fff" />
                </TouchableOpacity>
              )}
            </>
          )}
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 50,
  },
  touchable: {
    borderRadius: 50,
    overflow: "hidden",
  },
  gradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 50,
    gap: 8,
  },
  icon: {},
  label: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: 0.2,
  },
  stopBtn: {
    marginLeft: 4,
    opacity: 0.85,
  },
  smallBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 4,
  },
});
