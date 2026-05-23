import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useMedications } from "@/context/MedicationsContext";
import { useSpeechContext } from "@/context/SpeechContext";
import { useColors } from "@/hooks/useColors";

export default function RemindersScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { medications } = useMedications();
  const { speak } = useSpeechContext();
  const topPad = Platform.OS === "web" ? 67 : insets.top + 8;

  const [reminders, setReminders] = useState(
    medications.map((m) => ({ id: m.id, name: m.name, time: m.time, enabled: true }))
  );
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [vibrationEnabled, setVibrationEnabled] = useState(true);
  const [advanceNotice, setAdvanceNotice] = useState(true);

  const toggleReminder = (id: string) => {
    setReminders((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
  };

  const handleSave = () => {
    const enabled = reminders.filter((r) => r.enabled);
    speak(
      enabled.length > 0
        ? `Lembretes salvos! Você receberá avisos para ${enabled.map((r) => r.name).join(", ")}.`
        : "Todos os lembretes foram desativados."
    );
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
          Lembretes
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Per-medication toggles */}
        <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
          Lembretes por medicamento
        </Text>
        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, shadowColor: colors.cardShadow },
          ]}
        >
          {reminders.map((r, i) => (
            <View key={r.id}>
              <View style={styles.reminderRow}>
                <View
                  style={[
                    styles.reminderIcon,
                    { backgroundColor: colors.secondary },
                  ]}
                >
                  <Feather name="bell" size={16} color={colors.purple} />
                </View>
                <View style={styles.reminderInfo}>
                  <Text
                    style={[styles.reminderName, { color: colors.foreground }]}
                    numberOfLines={1}
                  >
                    {r.name}
                  </Text>
                  <Text
                    style={[styles.reminderTime, { color: colors.mutedForeground }]}
                  >
                    {r.time}
                  </Text>
                </View>
                <Switch
                  value={r.enabled}
                  onValueChange={() => toggleReminder(r.id)}
                  trackColor={{
                    false: colors.progressBg,
                    true: colors.purpleLight,
                  }}
                  thumbColor={r.enabled ? colors.purple : "#fff"}
                  ios_backgroundColor={colors.progressBg}
                />
              </View>
              {i < reminders.length - 1 && (
                <View style={[styles.divider, { backgroundColor: colors.border }]} />
              )}
            </View>
          ))}
        </View>

        {/* Global settings */}
        <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
          Configurações gerais
        </Text>
        <View
          style={[
            styles.card,
            { backgroundColor: colors.card, shadowColor: colors.cardShadow },
          ]}
        >
          {[
            {
              icon: "volume-2" as const,
              label: "Som",
              sublabel: "Toque ao chegar a hora",
              value: soundEnabled,
              toggle: setSoundEnabled,
            },
            {
              icon: "smartphone" as const,
              label: "Vibração",
              sublabel: "Vibrar ao chegar a hora",
              value: vibrationEnabled,
              toggle: setVibrationEnabled,
            },
            {
              icon: "clock" as const,
              label: "Aviso antecipado",
              sublabel: "15 minutos antes da dose",
              value: advanceNotice,
              toggle: setAdvanceNotice,
            },
          ].map((item, i, arr) => (
            <View key={item.label}>
              <View style={styles.reminderRow}>
                <View
                  style={[
                    styles.reminderIcon,
                    { backgroundColor: colors.secondary },
                  ]}
                >
                  <Feather name={item.icon} size={16} color={colors.purple} />
                </View>
                <View style={styles.reminderInfo}>
                  <Text
                    style={[styles.reminderName, { color: colors.foreground }]}
                  >
                    {item.label}
                  </Text>
                  <Text
                    style={[styles.reminderTime, { color: colors.mutedForeground }]}
                  >
                    {item.sublabel}
                  </Text>
                </View>
                <Switch
                  value={item.value}
                  onValueChange={item.toggle}
                  trackColor={{
                    false: colors.progressBg,
                    true: colors.purpleLight,
                  }}
                  thumbColor={item.value ? colors.purple : "#fff"}
                  ios_backgroundColor={colors.progressBg}
                />
              </View>
              {i < arr.length - 1 && (
                <View style={[styles.divider, { backgroundColor: colors.border }]} />
              )}
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={[styles.saveBtn, { backgroundColor: colors.purple }]}
          onPress={handleSave}
          activeOpacity={0.85}
        >
          <Feather name="check" size={18} color="#fff" />
          <Text style={styles.saveBtnLabel}>Salvar lembretes</Text>
        </TouchableOpacity>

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
  sectionLabel: {
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 10,
    marginTop: 20,
  },
  card: {
    borderRadius: 24,
    overflow: "hidden",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 8,
  },
  reminderRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 12,
  },
  reminderIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  reminderInfo: { flex: 1 },
  reminderName: { fontSize: 14, fontWeight: "600" },
  reminderTime: { fontSize: 12, marginTop: 1 },
  divider: { height: 1, marginHorizontal: 16 },
  saveBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
    borderRadius: 50,
    marginTop: 24,
    shadowColor: "#7B2FBE",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 14,
    elevation: 10,
  },
  saveBtnLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },
});
