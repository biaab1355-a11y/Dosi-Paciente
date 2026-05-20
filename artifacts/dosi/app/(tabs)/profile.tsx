import { Feather } from "@expo/vector-icons";
import React from "react";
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
import { LinearGradient } from "expo-linear-gradient";

import { useTheme } from "@/context/ThemeContextExport";
import { useColors } from "@/hooks/useColors";

interface SettingRow {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  sublabel?: string;
  toggle?: boolean;
  toggleValue?: boolean;
  onToggle?: () => void;
  arrow?: boolean;
}

export default function ProfileScreen() {
  const colors = useColors();
  const { isDark, toggleTheme } = useTheme();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 67 : insets.top + 8;

  const settings: SettingRow[] = [
    {
      icon: "moon",
      label: "Modo escuro",
      sublabel: "Alterne quando preferir",
      toggle: true,
      toggleValue: isDark,
      onToggle: toggleTheme,
    },
    {
      icon: "mic",
      label: "Assistente de voz",
      sublabel: "Ouça todas as instruções",
      arrow: true,
    },
    {
      icon: "check-circle",
      label: "Marcar dose",
      sublabel: "Confirme quando tomar",
      arrow: true,
    },
    {
      icon: "video",
      label: "Telemedicina",
      sublabel: "Fale com um profissional",
      arrow: true,
    },
    {
      icon: "bell",
      label: "Lembretes",
      sublabel: "Avisos na hora certa",
      arrow: true,
    },
    {
      icon: "heart",
      label: "Acompanhamento",
      sublabel: "Progresso do tratamento",
      arrow: true,
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: topPad },
        ]}
      >
        {/* Avatar */}
        <View style={styles.avatarSection}>
          <LinearGradient
            colors={["#A855F7", "#7B2FBE"]}
            style={styles.avatar}
          >
            <Feather name="user" size={40} color="#fff" />
          </LinearGradient>
          <Text style={[styles.userName, { color: colors.foreground }]}>
            Melinda
          </Text>
          <Text style={[styles.userSubtitle, { color: colors.mutedForeground }]}>
            Paciente desde janeiro de 2025
          </Text>
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          {[
            { label: "Doses tomadas", value: "34" },
            { label: "Dias seguidos", value: "7" },
            { label: "Conquistas", value: "5" },
          ].map((stat) => (
            <View
              key={stat.label}
              style={[
                styles.statCard,
                {
                  backgroundColor: colors.card,
                  shadowColor: colors.cardShadow,
                },
              ]}
            >
              <Text style={[styles.statValue, { color: colors.purple }]}>
                {stat.value}
              </Text>
              <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>
                {stat.label}
              </Text>
            </View>
          ))}
        </View>

        {/* Settings */}
        <Text style={[styles.sectionHeader, { color: colors.mutedForeground }]}>
          Configurações
        </Text>

        <View
          style={[
            styles.settingsCard,
            {
              backgroundColor: colors.card,
              shadowColor: colors.cardShadow,
            },
          ]}
        >
          {settings.map((row, index) => (
            <View key={row.label}>
              <View style={styles.settingRow}>
                <View
                  style={[
                    styles.settingIcon,
                    { backgroundColor: colors.secondary },
                  ]}
                >
                  <Feather name={row.icon} size={18} color={colors.purple} />
                </View>
                <View style={styles.settingText}>
                  <Text
                    style={[styles.settingLabel, { color: colors.foreground }]}
                  >
                    {row.label}
                  </Text>
                  {row.sublabel && (
                    <Text
                      style={[
                        styles.settingSubLabel,
                        { color: colors.mutedForeground },
                      ]}
                    >
                      {row.sublabel}
                    </Text>
                  )}
                </View>
                {row.toggle ? (
                  <Switch
                    value={row.toggleValue}
                    onValueChange={row.onToggle}
                    trackColor={{
                      false: colors.progressBg,
                      true: colors.purpleLight,
                    }}
                    thumbColor={row.toggleValue ? colors.purple : "#fff"}
                    ios_backgroundColor={colors.progressBg}
                  />
                ) : row.arrow ? (
                  <Feather
                    name="chevron-right"
                    size={18}
                    color={colors.mutedForeground}
                  />
                ) : null}
              </View>
              {index < settings.length - 1 && (
                <View
                  style={[styles.divider, { backgroundColor: colors.border }]}
                />
              )}
            </View>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  avatarSection: {
    alignItems: "center",
    marginBottom: 24,
    gap: 8,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  userName: {
    fontSize: 24,
    fontWeight: "800",
  },
  userSubtitle: {
    fontSize: 13,
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    borderRadius: 20,
    padding: 14,
    alignItems: "center",
    gap: 4,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "800",
  },
  statLabel: {
    fontSize: 10,
    textAlign: "center",
    fontWeight: "500",
  },
  sectionHeader: {
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 12,
  },
  settingsCard: {
    borderRadius: 24,
    overflow: "hidden",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 8,
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 12,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  settingText: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 15,
    fontWeight: "600",
  },
  settingSubLabel: {
    fontSize: 12,
    marginTop: 2,
  },
  divider: {
    height: 1,
    marginHorizontal: 16,
  },
});
