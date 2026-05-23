import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useMedications } from "@/context/MedicationsContext";
import { useSpeechContext } from "@/context/SpeechContext";
import { useColors } from "@/hooks/useColors";

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: keyof typeof Feather.glyphMap;
  color: string;
  unlocked: boolean;
}

export default function AchievementsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { medications } = useMedications();
  const { speak } = useSpeechContext();
  const topPad = Platform.OS === "web" ? 67 : insets.top + 8;

  const takenCount = medications.filter((m) => m.taken).length;

  const achievements: Achievement[] = [
    {
      id: "1",
      title: "Primeira dose!",
      description: "Você tomou sua primeira dose. Parabéns!",
      icon: "star",
      color: "#F59E0B",
      unlocked: takenCount >= 1,
    },
    {
      id: "2",
      title: "Metade do caminho",
      description: "Você tomou metade das doses do dia.",
      icon: "trending-up",
      color: "#A855F7",
      unlocked: takenCount >= Math.ceil(medications.length / 2),
    },
    {
      id: "3",
      title: "Dia completo!",
      description: "Todas as doses do dia foram tomadas.",
      icon: "check-circle",
      color: "#22C55E",
      unlocked: takenCount === medications.length && medications.length > 0,
    },
    {
      id: "4",
      title: "3 dias seguidos",
      description: "Você não perdeu nenhuma dose por 3 dias.",
      icon: "calendar",
      color: "#60A5FA",
      unlocked: false,
    },
    {
      id: "5",
      title: "1 semana perfeita",
      description: "7 dias sem perder nenhuma dose. Incrível!",
      icon: "award",
      color: "#FF4DA8",
      unlocked: false,
    },
    {
      id: "6",
      title: "Mês exemplar",
      description: "30 dias cuidando da sua saúde com dedicação.",
      icon: "heart",
      color: "#EF4444",
      unlocked: false,
    },
  ];

  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  const handleAchievementPress = (a: Achievement) => {
    if (a.unlocked) {
      speak(
        `Conquista desbloqueada: ${a.title}. ${a.description}`
      );
    } else {
      speak(`Conquista bloqueada: ${a.title}. ${a.description}. Continue assim para desbloquear!`);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: topPad }]}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={[styles.backBtn, { backgroundColor: colors.card }]}
          activeOpacity={0.8}
        >
          <Feather name="chevron-left" size={22} color={colors.purple} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>
          Conquistas
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Summary */}
        <LinearGradient
          colors={["#9333EA", "#7B2FBE"]}
          style={styles.summaryCard}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.summaryNumber}>
            {unlockedCount}/{achievements.length}
          </Text>
          <Text style={styles.summaryLabel}>conquistas desbloqueadas</Text>
          <View style={styles.summaryBar}>
            <View
              style={[
                styles.summaryFill,
                {
                  width: `${(unlockedCount / achievements.length) * 100}%` as any,
                },
              ]}
            />
          </View>
        </LinearGradient>

        {/* Grid */}
        <View style={styles.grid}>
          {achievements.map((a) => (
            <TouchableOpacity
              key={a.id}
              style={[
                styles.badgeCard,
                {
                  backgroundColor: colors.card,
                  shadowColor: colors.cardShadow,
                  opacity: a.unlocked ? 1 : 0.5,
                },
              ]}
              onPress={() => handleAchievementPress(a)}
              activeOpacity={0.8}
            >
              <View
                style={[
                  styles.badgeIcon,
                  {
                    backgroundColor: a.unlocked ? a.color + "22" : colors.progressBg,
                  },
                ]}
              >
                <Feather
                  name={a.unlocked ? a.icon : "lock"}
                  size={28}
                  color={a.unlocked ? a.color : colors.mutedForeground}
                />
              </View>
              <Text
                style={[
                  styles.badgeTitle,
                  { color: a.unlocked ? colors.foreground : colors.mutedForeground },
                ]}
                numberOfLines={1}
              >
                {a.title}
              </Text>
              <Text
                style={[styles.badgeDesc, { color: colors.mutedForeground }]}
                numberOfLines={2}
              >
                {a.description}
              </Text>
              {a.unlocked && (
                <View
                  style={[styles.unlockedBadge, { backgroundColor: a.color }]}
                >
                  <Feather name="check" size={10} color="#fff" />
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 16,
    gap: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: "800",
    textAlign: "center",
  },
  scrollContent: { paddingHorizontal: 20 },
  summaryCard: {
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
    marginBottom: 24,
    gap: 6,
  },
  summaryNumber: {
    fontSize: 48,
    fontWeight: "800",
    color: "#fff",
  },
  summaryLabel: {
    fontSize: 14,
    color: "rgba(255,255,255,0.85)",
    fontWeight: "500",
  },
  summaryBar: {
    width: "100%",
    height: 8,
    backgroundColor: "rgba(255,255,255,0.25)",
    borderRadius: 4,
    marginTop: 8,
    overflow: "hidden",
  },
  summaryFill: {
    height: 8,
    backgroundColor: "#fff",
    borderRadius: 4,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  badgeCard: {
    width: "47%",
    borderRadius: 20,
    padding: 16,
    alignItems: "center",
    gap: 8,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 4,
  },
  badgeIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  badgeTitle: {
    fontSize: 13,
    fontWeight: "700",
    textAlign: "center",
  },
  badgeDesc: {
    fontSize: 11,
    textAlign: "center",
    lineHeight: 15,
  },
  unlockedBadge: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
});
