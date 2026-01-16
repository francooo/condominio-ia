import React from "react";
import { StyleSheet, View, ScrollView, Pressable } from "react-native";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useQuery } from "@tanstack/react-query";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { Card } from "@/components/Card";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { useTheme } from "@/hooks/useTheme";
import { useAuth } from "@/contexts/AuthContext";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";

interface Stats {
  totalResidents: number;
  totalDocuments: number;
  totalChats: number;
  recentQuestions: number;
}

interface StatCardProps {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  value: number | string;
  color: string;
}

function StatCard({ icon, label, value, color }: StatCardProps) {
  const { theme } = useTheme();

  return (
    <View style={[styles.statCard, { backgroundColor: theme.backgroundDefault }]}>
      <View style={[styles.statIconContainer, { backgroundColor: color + "15" }]}>
        <Feather name={icon} size={24} color={color} />
      </View>
      <ThemedText type="h2" style={styles.statValue}>
        {value}
      </ThemedText>
      <ThemedText type="small" style={{ color: theme.textSecondary }}>
        {label}
      </ThemedText>
    </View>
  );
}

interface QuickActionProps {
  icon: keyof typeof Feather.glyphMap;
  title: string;
  onPress?: () => void;
}

function QuickAction({ icon, title, onPress }: QuickActionProps) {
  const { theme } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.quickAction,
        {
          backgroundColor: theme.backgroundDefault,
          opacity: pressed ? 0.8 : 1,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
      ]}
    >
      <View
        style={[
          styles.quickActionIcon,
          { backgroundColor: theme.backgroundSecondary },
        ]}
      >
        <Feather name={icon} size={20} color={theme.primary} />
      </View>
      <ThemedText type="body" style={styles.quickActionText}>
        {title}
      </ThemedText>
      <Feather name="chevron-right" size={20} color={theme.textSecondary} />
    </Pressable>
  );
}

export default function AdminDashboardScreen() {
  const { theme } = useTheme();
  const { user } = useAuth();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const insets = useSafeAreaInsets();

  const { data: stats, isLoading } = useQuery<Stats>({
    queryKey: ["/api/admin/stats"],
  });

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.backgroundRoot }}
      contentContainerStyle={{
        paddingTop: headerHeight + Spacing.xl,
        paddingBottom: tabBarHeight + Spacing.xl,
        paddingHorizontal: Spacing.lg,
      }}
      scrollIndicatorInsets={{ bottom: insets.bottom }}
    >
      <View style={styles.greeting}>
        <ThemedText type="h2">
          Ola, {user?.name?.split(" ")[0] || "Admin"}!
        </ThemedText>
        <ThemedText type="body" style={{ color: theme.textSecondary }}>
          Painel administrativo
        </ThemedText>
      </View>

      <View style={styles.statsGrid}>
        {isLoading ? (
          <>
            <LoadingSkeleton width="48%" height={140} borderRadius={BorderRadius.md} />
            <LoadingSkeleton width="48%" height={140} borderRadius={BorderRadius.md} />
            <LoadingSkeleton width="48%" height={140} borderRadius={BorderRadius.md} />
            <LoadingSkeleton width="48%" height={140} borderRadius={BorderRadius.md} />
          </>
        ) : (
          <>
            <StatCard
              icon="users"
              label="Moradores"
              value={stats?.totalResidents || 0}
              color="#3B82F6"
            />
            <StatCard
              icon="file-text"
              label="Documentos"
              value={stats?.totalDocuments || 0}
              color="#10B981"
            />
            <StatCard
              icon="message-circle"
              label="Conversas"
              value={stats?.totalChats || 0}
              color="#8B5CF6"
            />
            <StatCard
              icon="activity"
              label="Perguntas Hoje"
              value={stats?.recentQuestions || 0}
              color="#F59E0B"
            />
          </>
        )}
      </View>

      <ThemedText type="h4" style={styles.sectionTitle}>
        Acoes Rapidas
      </ThemedText>

      <Card elevation={1} style={styles.actionsCard}>
        <QuickAction icon="upload" title="Enviar Documento" />
        <View style={[styles.divider, { backgroundColor: theme.border }]} />
        <QuickAction icon="user-plus" title="Adicionar Morador" />
        <View style={[styles.divider, { backgroundColor: theme.border }]} />
        <QuickAction icon="list" title="Ver Perguntas Recentes" />
      </Card>

      <ThemedText type="h4" style={styles.sectionTitle}>
        Atividade Recente
      </ThemedText>

      <Card elevation={1} style={styles.activityCard}>
        <View style={styles.activityItem}>
          <View
            style={[
              styles.activityDot,
              { backgroundColor: theme.accent },
            ]}
          />
          <View style={styles.activityContent}>
            <ThemedText type="body">
              Nova pergunta sobre horario da piscina
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              Ha 5 minutos
            </ThemedText>
          </View>
        </View>
        <View style={styles.activityItem}>
          <View
            style={[
              styles.activityDot,
              { backgroundColor: theme.primary },
            ]}
          />
          <View style={styles.activityContent}>
            <ThemedText type="body">
              Documento atualizado: Regimento Interno
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              Ha 2 horas
            </ThemedText>
          </View>
        </View>
        <View style={styles.activityItem}>
          <View
            style={[
              styles.activityDot,
              { backgroundColor: theme.warning },
            ]}
          />
          <View style={styles.activityContent}>
            <ThemedText type="body">
              Novo morador cadastrado
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              Ha 1 dia
            </ThemedText>
          </View>
        </View>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  greeting: {
    marginBottom: Spacing["2xl"],
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: Spacing["2xl"],
  },
  statCard: {
    width: "48%",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
    ...Shadows.small,
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  statValue: {
    marginBottom: Spacing.xs,
  },
  sectionTitle: {
    marginBottom: Spacing.lg,
  },
  actionsCard: {
    padding: 0,
    marginBottom: Spacing["2xl"],
  },
  quickAction: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
  },
  quickActionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  quickActionText: {
    flex: 1,
    fontWeight: "500",
  },
  divider: {
    height: 1,
    marginHorizontal: Spacing.lg,
  },
  activityCard: {
    padding: Spacing.lg,
  },
  activityItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: Spacing.lg,
  },
  activityDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginTop: Spacing.sm,
    marginRight: Spacing.md,
  },
  activityContent: {
    flex: 1,
  },
});
