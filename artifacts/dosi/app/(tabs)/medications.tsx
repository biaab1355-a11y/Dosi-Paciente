import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useRef } from "react";
import {
  Animated,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GlowButton } from "@/components/GlowButton";
import { useMedications } from "@/context/MedicationsContext";
import { useColors } from "@/hooks/useColors";

const TIME_ICONS: Record<string, keyof typeof Feather.glyphMap> = {
  "08:00": "sun",
  "14:00": "cloud",
  "20:00": "sunset",
  "22:00": "moon",
};

function MedicationRow({
  medication,
  onToggle,
  onPress,
}: {
  medication: ReturnType<typeof useMedications>["medications"][0];
  onToggle: () => void;
  onPress: () => void;
}) {
  const colors = useColors();
  const checkScale = useRef(new Animated.Value(1)).current;

  const handleToggle = () => {
    Animated.sequence([
      Animated.spring(checkScale, {
        toValue: 1.2,
        useNativeDriver: true,
        speed: 60,
      }),
      Animated.spring(checkScale, {
        toValue: 1,
        useNativeDriver: true,
        speed: 40,
      }),
    ]).start(onToggle);
  };

  return (
    <TouchableOpacity
      style={[
        styles.medRow,
        {
          backgroundColor: colors.card,
          shadowColor: colors.cardShadow,
          opacity: medication.taken ? 0.75 : 1,
        },
      ]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View
        style={[
          styles.timeIconWrapper,
          { backgroundColor: medication.color + "22" },
        ]}
      >
        <Feather
          name={TIME_ICONS[medication.time] ?? "clock"}
          size={20}
          color={medication.color}
        />
      </View>

      <View style={styles.medInfo}>
        <Text
          style={[
            styles.medName,
            {
              color: colors.foreground,
              textDecorationLine: medication.taken ? "line-through" : "none",
            },
          ]}
        >
          {medication.name}
        </Text>
        <Text style={[styles.medQty, { color: colors.mutedForeground }]}>
          {medication.quantity}
        </Text>
      </View>

      <Animated.View style={{ transform: [{ scale: checkScale }] }}>
        <TouchableOpacity
          onPress={handleToggle}
          style={[
            styles.checkBtn,
            {
              backgroundColor: medication.taken
                ? colors.successGreen
                : colors.progressBg,
              borderColor: medication.taken
                ? colors.successGreen
                : colors.border,
            },
          ]}
          activeOpacity={0.8}
        >
          {medication.taken && (
            <Feather name="check" size={14} color="#fff" />
          )}
        </TouchableOpacity>
      </Animated.View>
    </TouchableOpacity>
  );
}

export default function MedicationsScreen() {
  const colors = useColors();
  const { medications, markTaken, markUntaken } = useMedications();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top + 8;

  const groupedByTime = medications.reduce<
    Record<string, typeof medications>
  >((acc, med) => {
    if (!acc[med.time]) acc[med.time] = [];
    acc[med.time]!.push(med);
    return acc;
  }, {});

  const now = new Date();
  const dateStr = now.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.headerContainer, { paddingTop: topPad }]}>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>
          Medicamentos do dia
        </Text>
        <Text style={[styles.headerDate, { color: colors.mutedForeground }]}>
          {dateStr}
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {Object.entries(groupedByTime)
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([time, meds]) => (
            <View key={time} style={styles.timeGroup}>
              <Text style={[styles.timeLabel, { color: colors.purple }]}>
                {time}
              </Text>
              {meds.map((med) => (
                <MedicationRow
                  key={med.id}
                  medication={med}
                  onToggle={() =>
                    med.taken ? markUntaken(med.id) : markTaken(med.id)
                  }
                  onPress={() =>
                    router.push({
                      pathname: "/medication-details",
                      params: { id: med.id },
                    })
                  }
                />
              ))}
            </View>
          ))}

        <View style={{ height: 16 }} />

        <GlowButton
          label="Ouvir todas as doses"
          onPress={() => {}}
          colors={["#9333EA", "#7B2FBE"]}
          glowColor="#7B2FBE"
          icon={<Feather name="volume-2" size={18} color="#fff" />}
        />

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContainer: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 4,
  },
  headerDate: {
    fontSize: 13,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  timeGroup: {
    marginBottom: 20,
  },
  timeLabel: {
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 10,
  },
  medRow: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 20,
    padding: 14,
    marginBottom: 10,
    gap: 12,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 4,
  },
  timeIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  medInfo: {
    flex: 1,
  },
  medName: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 2,
  },
  medQty: {
    fontSize: 12,
  },
  checkBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
});
