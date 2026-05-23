import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Animated,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";

import { useSpeechContext } from "@/context/SpeechContext";
import { useColors } from "@/hooks/useColors";

export default function TelemedicineScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { speak } = useSpeechContext();
  const topPad = Platform.OS === "web" ? 67 : insets.top + 8;

  const [consultationState, setConsultationState] = useState<
    "idle" | "connecting" | "active"
  >("idle");
  const pulseAnim = React.useRef(new Animated.Value(1)).current;

  const startPulse = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.08, duration: 800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      ])
    ).start();
  };

  const handleStartConsultation = () => {
    setConsultationState("connecting");
    startPulse();
    speak("Conectando com um profissional de saúde. Por favor, aguarde um momento.");
    setTimeout(() => {
      setConsultationState("active");
      speak("Conexão estabelecida! Um médico está disponível para te atender agora.");
    }, 3000);
  };

  const handleEndConsultation = () => {
    setConsultationState("idle");
    pulseAnim.stopAnimation();
    speak("Consulta encerrada. Obrigada por usar a Dosi. Cuide-se bem!");
  };

  const SERVICES = [
    { icon: "video" as const, title: "Atendimento por vídeo", subtitle: "Fale com médicos e especialistas" },
    { icon: "shield" as const, title: "Rápido e seguro", subtitle: "Sua saúde em boas mãos" },
    { icon: "clock" as const, title: "Quando quiser", subtitle: "Disponível todos os dias" },
  ];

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
          Telemedicina
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Active consultation */}
        {consultationState === "active" ? (
          <View
            style={[
              styles.activeCard,
              { backgroundColor: "#22C55E11", borderColor: "#22C55E44" },
            ]}
          >
            <View style={[styles.activeDot, { backgroundColor: "#22C55E" }]} />
            <View style={styles.activeText}>
              <Text style={[styles.activeTitle, { color: colors.foreground }]}>
                Consulta em andamento
              </Text>
              <Text style={[styles.activeSubtitle, { color: colors.mutedForeground }]}>
                Dr. Carlos está disponível
              </Text>
            </View>
            <TouchableOpacity
              style={styles.endBtn}
              onPress={handleEndConsultation}
              activeOpacity={0.8}
            >
              <Text style={styles.endBtnLabel}>Encerrar</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        {/* Hero */}
        <View style={styles.heroSection}>
          <Text style={[styles.heroTitle, { color: colors.foreground }]}>
            Fale com um profissional{"\n"}de saúde quando precisar.
          </Text>
          <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
            <Image
              source={require("@/assets/images/doctor.png")}
              style={styles.doctorImage}
              resizeMode="contain"
            />
          </Animated.View>
        </View>

        {/* Services */}
        {SERVICES.map((s) => (
          <TouchableOpacity
            key={s.title}
            style={[
              styles.serviceCard,
              { backgroundColor: colors.card, shadowColor: colors.cardShadow },
            ]}
            onPress={() => speak(`${s.title}: ${s.subtitle}`)}
            activeOpacity={0.8}
          >
            <View style={[styles.serviceIcon, { backgroundColor: colors.secondary }]}>
              <Feather name={s.icon} size={20} color={colors.purple} />
            </View>
            <View style={styles.serviceText}>
              <Text style={[styles.serviceTitle, { color: colors.foreground }]}>
                {s.title}
              </Text>
              <Text style={[styles.serviceSubtitle, { color: colors.mutedForeground }]}>
                {s.subtitle}
              </Text>
            </View>
            <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
          </TouchableOpacity>
        ))}

        <View style={{ height: 20 }} />

        {consultationState === "idle" ? (
          <TouchableOpacity
            onPress={handleStartConsultation}
            activeOpacity={0.9}
            style={styles.ctaWrapper}
          >
            <LinearGradient
              colors={["#FF4DA8", "#E91E8C"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.cta}
            >
              <Feather name="video" size={20} color="#fff" />
              <Text style={styles.ctaLabel}>Iniciar consulta</Text>
            </LinearGradient>
          </TouchableOpacity>
        ) : consultationState === "connecting" ? (
          <View style={[styles.connectingCard, { backgroundColor: colors.card }]}>
            <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
              <View style={[styles.connectingDot, { backgroundColor: colors.purple }]} />
            </Animated.View>
            <Text style={[styles.connectingText, { color: colors.foreground }]}>
              Conectando com um médico...
            </Text>
          </View>
        ) : (
          <TouchableOpacity
            onPress={handleEndConsultation}
            activeOpacity={0.9}
            style={styles.ctaWrapper}
          >
            <LinearGradient
              colors={["#EF4444", "#DC2626"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.cta}
            >
              <Feather name="phone-off" size={20} color="#fff" />
              <Text style={styles.ctaLabel}>Encerrar consulta</Text>
            </LinearGradient>
          </TouchableOpacity>
        )}

        <View style={{ height: 100 }} />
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
  headerTitle: { flex: 1, fontSize: 18, fontWeight: "700", textAlign: "center" },
  scrollContent: { paddingHorizontal: 20 },
  activeCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    marginBottom: 16,
    gap: 10,
  },
  activeDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  activeText: { flex: 1 },
  activeTitle: { fontSize: 14, fontWeight: "700" },
  activeSubtitle: { fontSize: 12 },
  endBtn: {
    backgroundColor: "#EF444422",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  endBtnLabel: { fontSize: 13, fontWeight: "600", color: "#EF4444" },
  heroSection: { alignItems: "center", paddingVertical: 16, gap: 16 },
  heroTitle: { fontSize: 20, fontWeight: "700", textAlign: "center", lineHeight: 28 },
  doctorImage: { width: 200, height: 200 },
  serviceCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 20,
    padding: 16,
    marginBottom: 10,
    gap: 12,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 4,
  },
  serviceIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  serviceText: { flex: 1 },
  serviceTitle: { fontSize: 15, fontWeight: "700" },
  serviceSubtitle: { fontSize: 12, marginTop: 2 },
  ctaWrapper: { borderRadius: 50, overflow: "hidden" },
  cta: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    paddingHorizontal: 24,
    gap: 10,
    shadowColor: "#FF4DA8",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 16,
    elevation: 10,
  },
  ctaLabel: { fontSize: 17, fontWeight: "700", color: "#fff" },
  connectingCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    borderRadius: 20,
    padding: 20,
  },
  connectingDot: { width: 14, height: 14, borderRadius: 7 },
  connectingText: { fontSize: 16, fontWeight: "600" },
});
