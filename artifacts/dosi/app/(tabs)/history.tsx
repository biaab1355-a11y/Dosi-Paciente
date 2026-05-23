import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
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
import { VoiceButton } from "@/components/VoiceButton";

type TabType = "doses" | "prescricoes";

export default function HistoryScreen() {
  const colors = useColors();
  const { medications } = useMedications();
  const { speak } = useSpeechContext();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<TabType>("doses");
  const topPad = Platform.OS === "web" ? 67 : insets.top + 8;

  const now = new Date();
  const dateStr = now.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const takenCount = medications.filter((m) => m.taken).length;
  const pendingCount = medications.length - takenCount;

  const reportText = `Relatório de hoje, ${dateStr}. Você tomou ${takenCount} de ${medications.length} doses. ${
    pendingCount > 0
      ? `Faltam ${pendingCount} doses: ${medications
          .filter((m) => !m.taken)
          .map((m) => `${m.name} às ${m.time}`)
          .join(", ")}.`
      : "Todas as doses foram tomadas. Parabéns!"
  }`;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.headerContainer, { paddingTop: topPad }]}>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>
          Histórico
        </Text>

        <View
          style={[styles.tabSelector, { backgroundColor: colors.progressBg }]}
        >
          {(["doses", "prescricoes"] as TabType[]).map((t) => (
            <TouchableOpacity
              key={t}
              style={[
                styles.tabSelectorBtn,
                activeTab === t && { backgroundColor: colors.purple },
              ]}
              onPress={() => setActiveTab(t)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.tabSelectorLabel,
                  {
                    color: activeTab === t ? "#fff" : colors.mutedForeground,
                    fontWeight: activeTab === t ? "700" : "500",
                  },
                ]}
              >
                {t === "doses" ? "Doses" : "Prescrições"}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.dateLabel, { color: colors.mutedForeground }]}>
          Hoje, {dateStr}
        </Text>

        {activeTab === "doses" ? (
          <>
            {/* Summary row */}
            <View style={styles.summaryRow}>
              <View
                style={[
                  styles.summaryChip,
                  { backgroundColor: colors.successGreen + "22" },
                ]}
              >
                <Feather name="check-circle" size={14} color={colors.successGreen} />
                <Text style={[styles.summaryChipText, { color: colors.successGreen }]}>
                  {takenCount} tomadas
                </Text>
              </View>
              <View
                style={[
                  styles.summaryChip,
                  { backgroundColor: colors.warningOrange + "22" },
                ]}
              >
                <Feather name="clock" size={14} color={colors.warningOrange} />
                <Text style={[styles.summaryChipText, { color: colors.warningOrange }]}>
                  {pendingCount} pendentes
                </Text>
              </View>
            </View>

            {medications.map((entry) => (
              <TouchableOpacity
                key={entry.id}
                style={[
                  styles.historyRow,
                  {
                    backgroundColor: colors.card,
                    shadowColor: colors.cardShadow,
                  },
                ]}
                onPress={() =>
                  speak(
                    `${entry.name} às ${entry.time}: ${entry.taken ? "dose tomada." : "dose pendente."}`
                  )
                }
                activeOpacity={0.8}
              >
                <View style={styles.historyLeft}>
                  <Text style={[styles.historyTime, { color: colors.purple }]}>
                    {entry.time}
                  </Text>
                  <Text style={[styles.historyName, { color: colors.foreground }]}>
                    {entry.name}
                  </Text>
                  <Text
                    style={[
                      styles.historyStatus,
                      {
                        color: entry.taken
                          ? colors.successGreen
                          : colors.warningOrange,
                      },
                    ]}
                  >
                    {entry.taken ? "Tomado" : "Pendente"}
                  </Text>
                </View>
                <View
                  style={[
                    styles.statusIcon,
                    {
                      backgroundColor: entry.taken
                        ? colors.successGreen + "22"
                        : colors.warningOrange + "22",
                    },
                  ]}
                >
                  <Feather
                    name={entry.taken ? "check-circle" : "clock"}
                    size={20}
                    color={
                      entry.taken ? colors.successGreen : colors.warningOrange
                    }
                  />
                </View>
              </TouchableOpacity>
            ))}
          </>
        ) : (
          <View style={styles.emptyState}>
            <View
              style={[styles.emptyIcon, { backgroundColor: colors.secondary }]}
            >
              <Feather name="file-text" size={32} color={colors.purple} />
            </View>
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
              Nenhuma prescrição
            </Text>
            <Text
              style={[styles.emptySubtitle, { color: colors.mutedForeground }]}
            >
              Suas prescrições aparecerão aqui
            </Text>
            <TouchableOpacity
              style={[
                styles.addPrescBtn,
                { backgroundColor: colors.secondary },
              ]}
              onPress={() =>
                speak(
                  "Para adicionar uma prescrição, peça ao seu médico para cadastrá-la no aplicativo."
                )
              }
              activeOpacity={0.8}
            >
              <Feather name="plus" size={16} color={colors.purple} />
              <Text style={[styles.addPrescLabel, { color: colors.purple }]}>
                Como adicionar?
              </Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={{ height: 20 }} />

        <VoiceButton
          label="Ver relatório"
          text={reportText}
          gradColors={["#9333EA", "#7B2FBE"]}
          glowColor="#7B2FBE"
        />

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerContainer: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    gap: 16,
  },
  headerTitle: { fontSize: 22, fontWeight: "800" },
  tabSelector: {
    flexDirection: "row",
    borderRadius: 14,
    padding: 4,
  },
  tabSelectorBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: "center",
  },
  tabSelectorLabel: { fontSize: 14 },
  scrollContent: { paddingHorizontal: 20 },
  dateLabel: {
    fontSize: 13,
    marginBottom: 12,
    textTransform: "capitalize",
  },
  summaryRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },
  summaryChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  summaryChipText: { fontSize: 13, fontWeight: "600" },
  historyRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 20,
    padding: 16,
    marginBottom: 10,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 4,
  },
  historyLeft: { flex: 1, gap: 2 },
  historyTime: { fontSize: 13, fontWeight: "700" },
  historyName: { fontSize: 15, fontWeight: "700" },
  historyStatus: { fontSize: 12, fontWeight: "600" },
  statusIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyState: { alignItems: "center", paddingVertical: 48, gap: 12 },
  emptyIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  emptyTitle: { fontSize: 18, fontWeight: "700" },
  emptySubtitle: { fontSize: 14, textAlign: "center" },
  addPrescBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginTop: 4,
  },
  addPrescLabel: { fontSize: 13, fontWeight: "600" },
});
