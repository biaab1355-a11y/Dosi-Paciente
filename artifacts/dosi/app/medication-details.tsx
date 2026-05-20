import { Feather } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import {
  Image,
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

interface InstructionCardProps {
  icon: keyof typeof Feather.glyphMap;
  iconBg: string;
  title: string;
  text: string;
}

function InstructionCard({ icon, iconBg, title, text }: InstructionCardProps) {
  const colors = useColors();
  return (
    <View
      style={[
        styles.instructionCard,
        {
          backgroundColor: colors.card,
          shadowColor: colors.cardShadow,
        },
      ]}
    >
      <View style={[styles.instructionIcon, { backgroundColor: iconBg }]}>
        <Feather name={icon} size={20} color="#fff" />
      </View>
      <View style={styles.instructionText}>
        <Text
          style={[styles.instructionTitle, { color: colors.foreground }]}
        >
          {title}
        </Text>
        <Text
          style={[styles.instructionBody, { color: colors.mutedForeground }]}
        >
          {text}
        </Text>
      </View>
      <TouchableOpacity
        style={[styles.speakerBtn, { backgroundColor: colors.secondary }]}
        activeOpacity={0.8}
      >
        <Feather name="volume-2" size={16} color={colors.purple} />
      </TouchableOpacity>
    </View>
  );
}

export default function MedicationDetailsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { medications, markTaken } = useMedications();

  const medication = medications.find((m) => m.id === id) ?? medications[0];
  const topPad = Platform.OS === "web" ? 67 : insets.top + 8;

  if (!medication) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.foreground }}>Medicamento não encontrado</Text>
      </View>
    );
  }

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
          Detalhes do medicamento
        </Text>
        <TouchableOpacity
          style={[styles.backBtn, { backgroundColor: colors.card }]}
          activeOpacity={0.8}
        >
          <Feather name="volume-2" size={20} color={colors.purple} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Pill Hero */}
        <View style={styles.pillHero}>
          <Image
            source={require("@/assets/images/pill_white.png")}
            style={styles.pillImage}
            resizeMode="contain"
          />
          <Text style={[styles.medName, { color: colors.foreground }]}>
            {medication.name}
          </Text>
          <Text style={[styles.medQty, { color: colors.mutedForeground }]}>
            {medication.quantity}
          </Text>
        </View>

        {/* Instruction Cards */}
        <InstructionCard
          icon="droplet"
          iconBg={colors.purpleLight}
          title="Como tomar"
          text={medication.instructions}
        />
        <InstructionCard
          icon="clock"
          iconBg={colors.skyBlue}
          title="Melhor horário"
          text={medication.bestTime}
        />
        <InstructionCard
          icon="alert-circle"
          iconBg={colors.warningOrange}
          title="Atenção"
          text={medication.warning}
        />

        <View style={{ height: 16 }} />

        <GlowButton
          label="Ouvir tudo"
          onPress={() => {}}
          colors={["#9333EA", "#7B2FBE"]}
          glowColor="#7B2FBE"
          icon={<Feather name="volume-2" size={18} color="#fff" />}
        />

        {!medication.taken && (
          <GlowButton
            label="Já tomei esta dose"
            onPress={() => {
              markTaken(medication.id);
              router.back();
            }}
            colors={["#FF4DA8", "#E91E8C"]}
            glowColor="#FF4DA8"
            icon={<Feather name="check" size={18} color="#fff" />}
            style={{ marginTop: 12 }}
          />
        )}

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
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
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  pillHero: {
    alignItems: "center",
    paddingVertical: 32,
    gap: 8,
  },
  pillImage: {
    width: 140,
    height: 140,
    marginBottom: 8,
  },
  medName: {
    fontSize: 22,
    fontWeight: "800",
    textAlign: "center",
  },
  medQty: {
    fontSize: 14,
    textAlign: "center",
  },
  instructionCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    gap: 12,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 4,
  },
  instructionIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  instructionText: {
    flex: 1,
  },
  instructionTitle: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 2,
  },
  instructionBody: {
    fontSize: 12,
    lineHeight: 16,
  },
  speakerBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
});
