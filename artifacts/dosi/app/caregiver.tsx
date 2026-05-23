import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useSpeechContext } from "@/context/SpeechContext";
import { useColors } from "@/hooks/useColors";

export default function CaregiverScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { speak } = useSpeechContext();
  const topPad = Platform.OS === "web" ? 67 : insets.top + 8;

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [invited, setInvited] = useState(false);

  const handleInvite = () => {
    if (!name.trim()) {
      speak("Por favor, insira o nome do cuidador.");
      return;
    }
    setInvited(true);
    speak(
      `Convite enviado para ${name}! Assim que ${name} aceitar, poderá acompanhar seu tratamento.`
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
          Convide um cuidador
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={styles.hero}>
          <LinearGradient
            colors={["#A855F7", "#7B2FBE"]}
            style={styles.heroIcon}
          >
            <Feather name="users" size={40} color="#fff" />
          </LinearGradient>
          <Text style={[styles.heroTitle, { color: colors.foreground }]}>
            Alguém de confiança pode te ajudar
          </Text>
          <Text style={[styles.heroSubtitle, { color: colors.mutedForeground }]}>
            O cuidador poderá acompanhar seu progresso e receber lembretes sobre suas doses.
          </Text>
        </View>

        {/* Form */}
        {!invited ? (
          <View
            style={[
              styles.form,
              { backgroundColor: colors.card, shadowColor: colors.cardShadow },
            ]}
          >
            <Text style={[styles.fieldLabel, { color: colors.mutedForeground }]}>
              Nome do cuidador
            </Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Ex: Maria Silva"
              placeholderTextColor={colors.mutedForeground}
              style={[
                styles.input,
                {
                  backgroundColor: colors.backgroundAlt,
                  color: colors.foreground,
                  borderColor: colors.border,
                },
              ]}
            />

            <Text style={[styles.fieldLabel, { color: colors.mutedForeground }]}>
              Telefone ou e-mail
            </Text>
            <TextInput
              value={contact}
              onChangeText={setContact}
              placeholder="Ex: (11) 99999-9999"
              placeholderTextColor={colors.mutedForeground}
              keyboardType="phone-pad"
              style={[
                styles.input,
                {
                  backgroundColor: colors.backgroundAlt,
                  color: colors.foreground,
                  borderColor: colors.border,
                },
              ]}
            />

            <TouchableOpacity
              style={[styles.inviteBtn, { backgroundColor: colors.purple }]}
              onPress={handleInvite}
              activeOpacity={0.85}
            >
              <Feather name="send" size={18} color="#fff" />
              <Text style={styles.inviteBtnLabel}>Enviar convite</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View
            style={[
              styles.successCard,
              { backgroundColor: colors.card, shadowColor: colors.cardShadow },
            ]}
          >
            <View style={[styles.successIcon, { backgroundColor: "#22C55E22" }]}>
              <Feather name="check-circle" size={40} color="#22C55E" />
            </View>
            <Text style={[styles.successTitle, { color: colors.foreground }]}>
              Convite enviado!
            </Text>
            <Text style={[styles.successSubtitle, { color: colors.mutedForeground }]}>
              {name} receberá um convite para acompanhar seu tratamento.
            </Text>
            <TouchableOpacity
              style={[styles.anotherBtn, { backgroundColor: colors.secondary }]}
              onPress={() => {
                setInvited(false);
                setName("");
                setContact("");
              }}
              activeOpacity={0.8}
            >
              <Text style={[styles.anotherBtnLabel, { color: colors.purple }]}>
                Convidar outra pessoa
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Info cards */}
        <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
          O que o cuidador pode fazer
        </Text>
        {[
          { icon: "eye" as const, title: "Ver progresso", desc: "Acompanhar quantas doses foram tomadas" },
          { icon: "bell" as const, title: "Receber alertas", desc: "Ser notificado quando uma dose for perdida" },
          { icon: "message-square" as const, title: "Enviar mensagens", desc: "Comunicar-se através do aplicativo" },
        ].map((item) => (
          <View
            key={item.title}
            style={[
              styles.infoCard,
              { backgroundColor: colors.card, shadowColor: colors.cardShadow },
            ]}
          >
            <View style={[styles.infoIcon, { backgroundColor: colors.secondary }]}>
              <Feather name={item.icon} size={18} color={colors.purple} />
            </View>
            <View style={styles.infoText}>
              <Text style={[styles.infoTitle, { color: colors.foreground }]}>
                {item.title}
              </Text>
              <Text style={[styles.infoDesc, { color: colors.mutedForeground }]}>
                {item.desc}
              </Text>
            </View>
          </View>
        ))}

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
  hero: {
    alignItems: "center",
    paddingVertical: 24,
    gap: 12,
  },
  heroIcon: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: "800",
    textAlign: "center",
  },
  heroSubtitle: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
  form: {
    borderRadius: 24,
    padding: 20,
    gap: 12,
    marginBottom: 24,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 8,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: -4,
  },
  input: {
    borderRadius: 14,
    padding: 14,
    fontSize: 15,
    borderWidth: 1,
  },
  inviteBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
    borderRadius: 50,
    marginTop: 8,
    shadowColor: "#7B2FBE",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 14,
    elevation: 10,
  },
  inviteBtnLabel: { fontSize: 16, fontWeight: "700", color: "#fff" },
  successCard: {
    borderRadius: 24,
    padding: 28,
    alignItems: "center",
    gap: 12,
    marginBottom: 24,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 8,
  },
  successIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  successTitle: { fontSize: 20, fontWeight: "800" },
  successSubtitle: { fontSize: 14, textAlign: "center", lineHeight: 20 },
  anotherBtn: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 20,
    marginTop: 4,
  },
  anotherBtnLabel: { fontSize: 14, fontWeight: "600" },
  sectionLabel: {
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 10,
    marginTop: 4,
  },
  infoCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 18,
    padding: 14,
    marginBottom: 10,
    gap: 12,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
    elevation: 4,
  },
  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  infoText: { flex: 1 },
  infoTitle: { fontSize: 14, fontWeight: "700" },
  infoDesc: { fontSize: 12, marginTop: 2, lineHeight: 16 },
});
