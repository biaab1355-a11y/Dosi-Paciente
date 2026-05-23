import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useRef } from "react";
import {
  Animated,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Mascot } from "@/components/Mascot";
import { GlowButton } from "@/components/GlowButton";
import { VoiceButton } from "@/components/VoiceButton";
import { ProgressRing } from "@/components/ProgressRing";
import { useMedications } from "@/context/MedicationsContext";
import { useSpeechContext } from "@/context/SpeechContext";
import { useTheme } from "@/context/ThemeContextExport";
import { useColors } from "@/hooks/useColors";

export default function HomeScreen() {
  const colors = useColors();
  const { isDark, toggleTheme } = useTheme();
  const { medications, markTaken, nextDose, takenDoses, totalDoses } =
    useMedications();
  const { speak } = useSpeechContext();
  const insets = useSafeAreaInsets();
  const checkScale = useRef(new Animated.Value(1)).current;

  const handleMarkTaken = () => {
    if (!nextDose || nextDose.taken) return;
    Animated.sequence([
      Animated.spring(checkScale, { toValue: 1.15, useNativeDriver: true, speed: 60 }),
      Animated.spring(checkScale, { toValue: 1, useNativeDriver: true, speed: 40 }),
    ]).start(() => {
      markTaken(nextDose.id);
      speak(
        `Parabéns! Você registrou sua dose de ${nextDose.name}. Continue assim! Você está cuidando muito bem da sua saúde.`
      );
    });
  };

  const progress = totalDoses > 0 ? takenDoses / totalDoses : 0;
  const topPad = Platform.OS === "web" ? 67 : insets.top + 8;

  const nextDoseText = nextDose
    ? `Sua próxima dose é de ${nextDose.name}, ${nextDose.quantity}, às ${nextDose.time.replace(":", " horas e ")} minutos. ${nextDose.instructions}`
    : "Parabéns! Você tomou todas as suas doses de hoje. Continue assim!";

  const greetingText = `Olá, Melinda! Eu sou a Dosi, sua assistente de saúde. ${
    nextDose
      ? `Você tem ${totalDoses - takenDoses} doses restantes hoje. Sua próxima dose é de ${nextDose.name} às ${nextDose.time}.`
      : "Você completou todas as suas doses hoje! Parabéns!"
  }`;

  const FEATURES = [
    {
      label: "Fale ou escute",
      icon: "mic" as const,
      onPress: () => router.push("/voice"),
    },
    {
      label: "Lembretes inteligentes",
      icon: "bell" as const,
      onPress: () => router.push("/reminders"),
    },
    {
      label: "Convide um cuidador",
      icon: "users" as const,
      onPress: () => router.push("/caregiver"),
    },
    {
      label: "Seguro e privado",
      icon: "shield" as const,
      onPress: () =>
        speak(
          "Seus dados são completamente seguros e privados. A Dosi nunca compartilha suas informações sem sua permissão."
        ),
    },
    {
      label: "Conquistas",
      icon: "award" as const,
      onPress: () => router.push("/achievements"),
    },
    {
      label: "Precisa de ajuda?",
      icon: "help-circle" as const,
      onPress: () => router.push("/voice"),
    },
  ];

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={[styles.content, { paddingTop: topPad }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoRow}>
          <Text style={[styles.logo, { color: colors.purple }]}>Dosi</Text>
        </View>
        <View style={styles.headerRight}>
          <Feather
            name={isDark ? "sun" : "moon"}
            size={18}
            color={colors.purple}
            style={{ marginRight: 4 }}
          />
          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{ false: colors.progressBg, true: colors.purpleLight }}
            thumbColor={isDark ? colors.purple : "#fff"}
            ios_backgroundColor={colors.progressBg}
          />
        </View>
      </View>

      {/* Greeting + Mascot */}
      <View style={styles.greetingRow}>
        <View style={styles.greetingText}>
          <Text style={[styles.greeting, { color: colors.foreground }]}>
            Olá, Melinda!
          </Text>
          <Text style={[styles.subGreeting, { color: colors.mutedForeground }]}>
            Vamos cuidar da sua saúde hoje.
          </Text>
          <TouchableOpacity
            style={[styles.greetingVoice, { backgroundColor: colors.secondary }]}
            onPress={() => speak(greetingText)}
            activeOpacity={0.8}
          >
            <Feather name="volume-2" size={14} color={colors.purple} />
            <Text style={[styles.greetingVoiceLabel, { color: colors.purple }]}>
              Ouvir
            </Text>
          </TouchableOpacity>
        </View>
        <Mascot size={100} />
      </View>

      {/* Next Dose Card */}
      {nextDose ? (
        <View
          style={[
            styles.doseCard,
            { backgroundColor: colors.card, shadowColor: colors.cardShadow },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.purple }]}>
            Próxima dose
          </Text>

          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() =>
              router.push({
                pathname: "/medication-details",
                params: { id: nextDose.id },
              })
            }
          >
            <View style={styles.doseRow}>
              <View style={styles.doseInfo}>
                <View style={styles.timeRow}>
                  <Feather name="moon" size={18} color={colors.purpleLight} />
                  <Text style={[styles.doseTime, { color: colors.foreground }]}>
                    {nextDose.time}
                  </Text>
                </View>
                <Text style={[styles.doseName, { color: colors.foreground }]}>
                  {nextDose.name}
                </Text>
                <Text
                  style={[styles.doseQty, { color: colors.mutedForeground }]}
                >
                  {nextDose.quantity}
                </Text>
              </View>
              <Image
                source={require("@/assets/images/pill_white.png")}
                style={styles.pillImage}
                resizeMode="contain"
              />
            </View>
          </TouchableOpacity>

          <VoiceButton
            label="Ouvir instruções"
            text={nextDoseText}
            gradColors={["#9333EA", "#7B2FBE"]}
            glowColor="#7B2FBE"
            style={styles.btn}
          />

          <Animated.View style={{ transform: [{ scale: checkScale }] }}>
            <GlowButton
              label={nextDose.taken ? "Dose registrada!" : "Já tomei esta dose"}
              onPress={handleMarkTaken}
              colors={["#FF4DA8", "#E91E8C"]}
              glowColor="#FF4DA8"
              icon={
                <Feather
                  name={nextDose.taken ? "check-circle" : "check"}
                  size={18}
                  color="#fff"
                />
              }
              style={styles.btn}
              disabled={nextDose.taken}
            />
          </Animated.View>
        </View>
      ) : (
        <View
          style={[
            styles.doseCard,
            { backgroundColor: colors.card, shadowColor: colors.cardShadow },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.purple }]}>
            Progresso de hoje
          </Text>
          <Text style={[styles.allDoneText, { color: colors.successGreen }]}>
            Todas as doses de hoje foram tomadas!
          </Text>
          <VoiceButton
            label="Ouvir resumo"
            text="Parabéns, Melinda! Você tomou todas as suas doses de hoje. Continue assim! Sua saúde agradece."
            gradColors={["#22C55E", "#16A34A"]}
            glowColor="#22C55E"
          />
        </View>
      )}

      {/* Progress Card */}
      <View
        style={[
          styles.progressCard,
          { backgroundColor: colors.card, shadowColor: colors.cardShadow },
        ]}
      >
        <View style={styles.progressHeader}>
          <View>
            <Text
              style={[styles.progressTitle, { color: colors.foreground }]}
            >
              Progresso de hoje
            </Text>
            <Text
              style={[styles.progressSub, { color: colors.mutedForeground }]}
            >
              {takenDoses} de {totalDoses} doses tomadas
            </Text>
          </View>
          <ProgressRing progress={progress} size={72} strokeWidth={7} />
        </View>

        <View
          style={[
            styles.progressBarBg,
            { backgroundColor: colors.progressBg },
          ]}
        >
          <View
            style={[
              styles.progressBarFill,
              {
                backgroundColor: colors.pink,
                width: `${Math.round(progress * 100)}%` as any,
              },
            ]}
          />
        </View>

        <Text
          style={[styles.remainingText, { color: colors.mutedForeground }]}
        >
          Faltam {totalDoses - takenDoses} doses para hoje.
        </Text>
      </View>

      {/* Feature grid */}
      <View style={styles.featureGrid}>
        {FEATURES.map((f) => (
          <TouchableOpacity
            key={f.label}
            style={[
              styles.featureItem,
              { backgroundColor: colors.card, shadowColor: colors.cardShadow },
            ]}
            activeOpacity={0.8}
            onPress={f.onPress}
          >
            <View
              style={[
                styles.featureIcon,
                { backgroundColor: colors.secondary },
              ]}
            >
              <Feather name={f.icon} size={22} color={colors.purple} />
            </View>
            <Text
              style={[styles.featureLabel, { color: colors.foreground }]}
              numberOfLines={2}
            >
              {f.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Bottom tagline */}
      <View style={styles.tagline}>
        <Mascot size={64} />
        <View style={styles.taglineText}>
          <Text style={[styles.taglineMain, { color: colors.foreground }]}>
            Você não está sozinha.
          </Text>
          <Text style={[styles.taglineSub, { color: colors.mutedForeground }]}>
            A Dosi te acompanha em cada passo do seu tratamento.
          </Text>
        </View>
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 32 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  logoRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  logo: { fontSize: 28, fontWeight: "800", letterSpacing: -0.5 },
  headerRight: { flexDirection: "row", alignItems: "center", gap: 4 },
  greetingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  greetingText: { flex: 1, gap: 4 },
  greeting: { fontSize: 26, fontWeight: "800", marginBottom: 2 },
  subGreeting: { fontSize: 14, lineHeight: 20 },
  greetingVoice: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    alignSelf: "flex-start",
    marginTop: 4,
  },
  greetingVoiceLabel: { fontSize: 12, fontWeight: "600" },
  doseCard: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 8,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 0.3,
    textTransform: "uppercase",
  },
  doseRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  doseInfo: { flex: 1 },
  timeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },
  doseTime: { fontSize: 48, fontWeight: "800", letterSpacing: -2, lineHeight: 56 },
  doseName: { fontSize: 16, fontWeight: "700", marginTop: 4 },
  doseQty: { fontSize: 13, marginTop: 2 },
  pillImage: { width: 80, height: 80, marginLeft: 8 },
  btn: { marginTop: 4 },
  allDoneText: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    paddingVertical: 8,
  },
  progressCard: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 8,
    gap: 12,
  },
  progressHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  progressTitle: { fontSize: 16, fontWeight: "700", marginBottom: 4 },
  progressSub: { fontSize: 13 },
  progressBarBg: { height: 8, borderRadius: 4, overflow: "hidden" },
  progressBarFill: { height: 8, borderRadius: 4 },
  remainingText: { fontSize: 13 },
  featureGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 24,
  },
  featureItem: {
    width: "30%",
    flex: 1,
    minWidth: "28%",
    borderRadius: 20,
    padding: 14,
    alignItems: "center",
    gap: 8,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 4,
  },
  featureIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  featureLabel: {
    fontSize: 11,
    fontWeight: "600",
    textAlign: "center",
    lineHeight: 14,
  },
  tagline: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginBottom: 8,
  },
  taglineText: { flex: 1 },
  taglineMain: { fontSize: 16, fontWeight: "700", marginBottom: 4 },
  taglineSub: { fontSize: 13, lineHeight: 18 },
});
