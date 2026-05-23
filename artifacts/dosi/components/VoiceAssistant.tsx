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

import { VoiceWave } from "@/components/VoiceWave";
import { useSpeechContext } from "@/context/SpeechContext";
import { useMedications } from "@/context/MedicationsContext";
import { useColors } from "@/hooks/useColors";

const QUICK_PHRASES = [
  { label: "Próxima dose", icon: "clock" as const },
  { label: "Progresso de hoje", icon: "bar-chart-2" as const },
  { label: "Como tomar", icon: "info" as const },
  { label: "Todas as doses", icon: "list" as const },
];

export function VoiceAssistant() {
  const colors = useColors();
  const { state, speak, stop, pause, resume } = useSpeechContext();
  const { medications, nextDose, takenDoses, totalDoses } = useMedications();
  const micScale = useRef(new Animated.Value(1)).current;
  const isPlaying = state === "playing";
  const isPaused = state === "paused";

  const handleMicPressIn = () =>
    Animated.spring(micScale, { toValue: 0.92, useNativeDriver: true, speed: 50 }).start();
  const handleMicPressOut = () =>
    Animated.spring(micScale, { toValue: 1, useNativeDriver: true, speed: 50 }).start();

  const handleMicPress = () => {
    if (isPlaying) {
      pause();
    } else if (isPaused) {
      resume();
    } else {
      const greeting = nextDose
        ? `Olá! Eu sou a Dosi. Sua próxima dose é de ${nextDose.name}, ${nextDose.quantity}, às ${nextDose.time}. Você já tomou ${takenDoses} de ${totalDoses} doses hoje. ${nextDose.instructions}`
        : `Olá! Eu sou a Dosi. Parabéns! Você completou todas as ${totalDoses} doses de hoje. Continue assim, você está indo muito bem!`;
      speak(greeting);
    }
  };

  const handleQuickPhrase = (label: string) => {
    switch (label) {
      case "Próxima dose":
        if (nextDose) {
          speak(`Sua próxima dose é de ${nextDose.name}, ${nextDose.quantity}, às ${nextDose.time}. ${nextDose.instructions}`);
        } else {
          speak("Você já tomou todas as doses de hoje. Parabéns!");
        }
        break;
      case "Progresso de hoje":
        speak(
          `Seu progresso de hoje: você tomou ${takenDoses} de ${totalDoses} doses. Faltam ${totalDoses - takenDoses} doses.`
        );
        break;
      case "Como tomar":
        if (nextDose) {
          speak(`Para tomar ${nextDose.name}: ${nextDose.instructions}. Atenção: ${nextDose.warning}.`);
        } else {
          speak("Você já completou todas as doses de hoje.");
        }
        break;
      case "Todas as doses":
        const allText = medications
          .map((m) => `${m.name} às ${m.time}: ${m.quantity}`)
          .join(". ");
        speak(`Suas doses de hoje são: ${allText}.`);
        break;
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Title */}
      <Text style={[styles.title, { color: colors.foreground }]}>
        Assistente de voz
      </Text>
      <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
        Ouça todas as instruções
      </Text>

      {/* Main mic button */}
      <Animated.View
        style={[styles.micOuter, { transform: [{ scale: micScale }] }]}
      >
        <TouchableOpacity
          onPress={handleMicPress}
          onPressIn={handleMicPressIn}
          onPressOut={handleMicPressOut}
          activeOpacity={0.9}
        >
          <LinearGradient
            colors={
              isPlaying
                ? ["#FF4DA8", "#E91E8C"]
                : isPaused
                ? ["#F97316", "#EA580C"]
                : ["#A855F7", "#7B2FBE"]
            }
            style={styles.micButton}
          >
            {isPlaying ? (
              <VoiceWave isPlaying height={32} barCount={5} color="#fff" />
            ) : (
              <Feather
                name={isPaused ? "play" : "mic"}
                size={40}
                color="#fff"
              />
            )}
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>

      <Text style={[styles.statusText, { color: colors.mutedForeground }]}>
        {isPlaying ? "Reproduzindo..." : isPaused ? "Pausado" : "Toque para ouvir"}
      </Text>

      {/* Stop button while playing */}
      {(isPlaying || isPaused) && (
        <TouchableOpacity
          onPress={stop}
          style={[styles.stopBtn, { backgroundColor: colors.secondary }]}
          activeOpacity={0.8}
        >
          <Feather name="square" size={16} color={colors.purple} />
          <Text style={[styles.stopLabel, { color: colors.purple }]}>
            Parar
          </Text>
        </TouchableOpacity>
      )}

      {/* Quick phrases */}
      <Text style={[styles.quickTitle, { color: colors.foreground }]}>
        Acesso rápido
      </Text>
      <View style={styles.quickGrid}>
        {QUICK_PHRASES.map((p) => (
          <TouchableOpacity
            key={p.label}
            style={[
              styles.quickItem,
              {
                backgroundColor: colors.card,
                shadowColor: colors.cardShadow,
              },
            ]}
            onPress={() => handleQuickPhrase(p.label)}
            activeOpacity={0.8}
          >
            <View
              style={[
                styles.quickIcon,
                { backgroundColor: colors.secondary },
              ]}
            >
              <Feather name={p.icon} size={18} color={colors.purple} />
            </View>
            <Text style={[styles.quickLabel, { color: colors.foreground }]}>
              {p.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Dosi message */}
      <View
        style={[
          styles.dosiMessage,
          { backgroundColor: colors.card, shadowColor: colors.cardShadow },
        ]}
      >
        <Text style={[styles.dosiText, { color: colors.mutedForeground }]}>
          A Dosi está aqui para te ajudar!
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 4,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 32,
    textAlign: "center",
  },
  micOuter: {
    marginBottom: 16,
  },
  micButton: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#7B2FBE",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 16,
  },
  statusText: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 16,
  },
  stopBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginBottom: 16,
  },
  stopLabel: {
    fontSize: 14,
    fontWeight: "600",
  },
  quickTitle: {
    fontSize: 16,
    fontWeight: "700",
    alignSelf: "flex-start",
    marginBottom: 12,
    marginTop: 8,
  },
  quickGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    width: "100%",
    marginBottom: 24,
  },
  quickItem: {
    width: "47%",
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    padding: 12,
    gap: 10,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
    elevation: 4,
  },
  quickIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  quickLabel: {
    fontSize: 13,
    fontWeight: "600",
    flex: 1,
  },
  dosiMessage: {
    borderRadius: 16,
    padding: 16,
    width: "100%",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 4,
  },
  dosiText: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
});
