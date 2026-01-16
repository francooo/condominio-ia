import React from "react";
import { StyleSheet, View, Pressable, Alert } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { ThemedText } from "@/components/ThemedText";
import { Card } from "@/components/Card";
import { useTheme } from "@/hooks/useTheme";
import { useAuth } from "@/contexts/AuthContext";
import { Spacing, BorderRadius } from "@/constants/theme";

interface MenuItemProps {
  icon: keyof typeof Feather.glyphMap;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  danger?: boolean;
}

function MenuItem({ icon, title, subtitle, onPress, danger }: MenuItemProps) {
  const { theme } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.menuItem,
        {
          backgroundColor: pressed ? theme.backgroundSecondary : "transparent",
        },
      ]}
    >
      <View
        style={[
          styles.menuIconContainer,
          {
            backgroundColor: danger
              ? "rgba(239, 68, 68, 0.1)"
              : theme.backgroundSecondary,
          },
        ]}
      >
        <Feather
          name={icon}
          size={20}
          color={danger ? "#EF4444" : theme.primary}
        />
      </View>
      <View style={styles.menuContent}>
        <ThemedText
          type="body"
          style={[styles.menuTitle, danger && { color: "#EF4444" }]}
        >
          {title}
        </ThemedText>
        {subtitle ? (
          <ThemedText
            type="small"
            style={{ color: theme.textSecondary }}
          >
            {subtitle}
          </ThemedText>
        ) : null}
      </View>
      <Feather name="chevron-right" size={20} color={theme.textSecondary} />
    </Pressable>
  );
}

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert(
      "Sair",
      "Tem certeza que deseja sair da sua conta?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Sair",
          style: "destructive",
          onPress: () => {
            logout();
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          },
        },
      ]
    );
  };

  return (
    <KeyboardAwareScrollViewCompat
      style={{ flex: 1, backgroundColor: theme.backgroundRoot }}
      contentContainerStyle={{
        paddingTop: headerHeight + Spacing.xl,
        paddingBottom: tabBarHeight + Spacing.xl,
        paddingHorizontal: Spacing.lg,
      }}
      scrollIndicatorInsets={{ bottom: insets.bottom }}
    >
      <View style={styles.profileHeader}>
        <View
          style={[
            styles.avatarContainer,
            { backgroundColor: theme.primary },
          ]}
        >
          <ThemedText type="h2" style={styles.avatarText}>
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </ThemedText>
        </View>
        <ThemedText type="h3" style={styles.userName}>
          {user?.name || "Usuario"}
        </ThemedText>
        <ThemedText type="body" style={{ color: theme.textSecondary }}>
          {user?.email || "email@example.com"}
        </ThemedText>
        <View
          style={[
            styles.roleBadge,
            {
              backgroundColor:
                user?.role === "admin"
                  ? theme.primary
                  : theme.backgroundSecondary,
            },
          ]}
        >
          <ThemedText
            type="small"
            style={{
              color: user?.role === "admin" ? "#FFFFFF" : theme.text,
              fontWeight: "600",
            }}
          >
            {user?.role === "admin" ? "Administrador" : "Morador"}
          </ThemedText>
        </View>
      </View>

      <Card elevation={1} style={styles.section}>
        <ThemedText
          type="small"
          style={[styles.sectionTitle, { color: theme.textSecondary }]}
        >
          CONDOMINIO
        </ThemedText>
        <MenuItem
          icon="home"
          title={user?.tenantName || "Condominio"}
          subtitle="Seu condominio"
        />
      </Card>

      <Card elevation={1} style={styles.section}>
        <ThemedText
          type="small"
          style={[styles.sectionTitle, { color: theme.textSecondary }]}
        >
          CONFIGURACOES
        </ThemedText>
        <MenuItem icon="bell" title="Notificacoes" />
        <MenuItem icon="shield" title="Privacidade" />
        <MenuItem icon="help-circle" title="Ajuda e Suporte" />
      </Card>

      <Card elevation={1} style={styles.section}>
        <MenuItem
          icon="log-out"
          title="Sair da conta"
          onPress={handleLogout}
          danger
        />
      </Card>

      <ThemedText
        type="small"
        style={[styles.version, { color: theme.textSecondary }]}
      >
        CondoIA v1.0.0
      </ThemedText>
    </KeyboardAwareScrollViewCompat>
  );
}

const styles = StyleSheet.create({
  profileHeader: {
    alignItems: "center",
    marginBottom: Spacing["3xl"],
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.lg,
  },
  avatarText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  userName: {
    marginBottom: Spacing.xs,
  },
  roleBadge: {
    marginTop: Spacing.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  section: {
    marginBottom: Spacing.lg,
    padding: 0,
    overflow: "hidden",
  },
  sectionTitle: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.sm,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontWeight: "500",
  },
  version: {
    textAlign: "center",
    marginTop: Spacing.lg,
  },
});
