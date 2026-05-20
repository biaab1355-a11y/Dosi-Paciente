import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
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
import { useColors } from "@/hooks/useColors";

interface ServiceCardProps {
  icon: keyof typeof Feather.glyphMap;
  title: string;
  subtitle: string;
}

function ServiceCard({ icon, title, subtitle }: ServiceCardProps) {
  const colors = useColors();
  return (
    <View
      style={[
        styles.serviceCard,
        {
          backgroundColor: colors.card,
          shadowColor: colors.cardShadow,
        },
      ]}
    >
      <View style={[styles.serviceIcon, { backgroundColor: colors.secondary }]}>
        <Feather name={icon} size={20} color={colors.purple} />
      </View>
      <View style={styles.serviceText}>
        <Text style={[styles.serviceTitle, { color: colors.foreground }]}>
          {title}
        </Text>
        <Text style={[styles.serviceSubtitle, { color: colors.mutedForeground }]}>
          {subtitle}
        </Text>
      </View>
    </View>
  );
}

export default function TelemedicineScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top + 8;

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
        {/* Hero */}
        <View style={styles.heroSection}>
          <Text style={[styles.heroTitle, { color: colors.foreground }]}>
            Fale com um profissional{"\n"}de saúde quando precisar.
          </Text>
          <Image
            source={require("@/assets/images/doctor.png")}
            style={styles.doctorImage}
            resizeMode="contain"
          />
        </View>

        {/* Info card */}
        <View
          style={[
            styles.infoCard,
            {
              backgroundColor: colors.card,
              shadowColor: colors.cardShadow,
            },
          ]}
        >
          <View
            style={[styles.infoIcon, { backgroundColor: colors.secondary }]}
          >
            <Feather name="video" size={22} color={colors.purple} />
          </View>
          <Text style={[styles.infoTitle, { color: colors.foreground }]}>
            Atendimento por vídeo
          </Text>
          <Text style={[styles.infoBody, { color: colors.mutedForeground }]}>
            Fale com médicos e especialistas
          </Text>
        </View>

        {/* Services */}
        <ServiceCard
          icon="shield"
          title="Rápido e seguro"
          subtitle="Sua saúde em boas mãos"
        />
        <ServiceCard
          icon="clock"
          title="Quando quiser"
          subtitle="Disponível todos os dias"
        />
        <ServiceCard
          icon="users"
          title="Especialistas"
          subtitle="Médicos qualificados"
        />
        <ServiceCard
          icon="lock"
          title="Privacidade garantida"
          subtitle="Suas informações são seguras"
        />

        <View style={{ height: 20 }} />

        <GlowButton
          label="Iniciar consulta"
          onPress={() => {}}
          colors={["#FF4DA8", "#E91E8C"]}
          glowColor="#FF4DA8"
          icon={<Feather name="video" size={18} color="#fff" />}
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
    fontWeight: "700",
    textAlign: "center",
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  heroSection: {
    alignItems: "center",
    paddingVertical: 16,
    gap: 16,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 28,
  },
  doctorImage: {
    width: 200,
    height: 200,
  },
  infoCard: {
    borderRadius: 24,
    padding: 20,
    alignItems: "center",
    marginBottom: 14,
    gap: 8,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 8,
  },
  infoIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "700",
  },
  infoBody: {
    fontSize: 13,
    textAlign: "center",
  },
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
  serviceText: {
    flex: 1,
  },
  serviceTitle: {
    fontSize: 15,
    fontWeight: "700",
  },
  serviceSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
});
