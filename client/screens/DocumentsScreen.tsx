import React, { useCallback } from "react";
import {
  StyleSheet,
  View,
  FlatList,
  Pressable,
  RefreshControl,
} from "react-native";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useQuery } from "@tanstack/react-query";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { ThemedText } from "@/components/ThemedText";
import { EmptyState } from "@/components/EmptyState";
import { ListLoadingSkeleton } from "@/components/LoadingSkeleton";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";

interface Document {
  id: number;
  name: string;
  type: string;
  createdAt: string;
}

const getDocumentIcon = (type: string): keyof typeof Feather.glyphMap => {
  switch (type.toLowerCase()) {
    case "regimento":
      return "book";
    case "convencao":
      return "file-text";
    case "comunicado":
      return "bell";
    case "ata":
      return "clipboard";
    default:
      return "file";
  }
};

const getDocumentColor = (type: string, theme: any): string => {
  switch (type.toLowerCase()) {
    case "regimento":
      return theme.primary;
    case "convencao":
      return "#10B981";
    case "comunicado":
      return "#F59E0B";
    case "ata":
      return "#8B5CF6";
    default:
      return theme.textSecondary;
  }
};

export default function DocumentsScreen() {
  const { theme } = useTheme();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const insets = useSafeAreaInsets();

  const {
    data: documents,
    isLoading,
    refetch,
    isRefetching,
  } = useQuery<Document[]>({
    queryKey: ["/api/admin/documents"],
  });

  const handleAddDocument = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const renderItem = useCallback(
    ({ item }: { item: Document }) => {
      const iconName = getDocumentIcon(item.type);
      const iconColor = getDocumentColor(item.type, theme);

      return (
        <Pressable
          style={({ pressed }) => [
            styles.documentItem,
            {
              backgroundColor: theme.backgroundDefault,
              opacity: pressed ? 0.9 : 1,
              transform: [{ scale: pressed ? 0.98 : 1 }],
            },
          ]}
        >
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: iconColor + "15" },
            ]}
          >
            <Feather name={iconName} size={22} color={iconColor} />
          </View>
          <View style={styles.documentContent}>
            <ThemedText type="body" numberOfLines={1} style={styles.documentName}>
              {item.name}
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              {item.type} - {formatDate(item.createdAt)}
            </ThemedText>
          </View>
          <Pressable
            hitSlop={12}
            style={styles.moreButton}
          >
            <Feather name="more-vertical" size={20} color={theme.textSecondary} />
          </Pressable>
        </Pressable>
      );
    },
    [theme]
  );

  const renderEmpty = () => (
    <EmptyState
      image={require("../../assets/images/empty-documents.png")}
      title="Nenhum documento"
      description="Adicione documentos para que os moradores possam consultar"
      actionLabel="Adicionar Documento"
      onAction={handleAddDocument}
    />
  );

  if (isLoading) {
    return (
      <View
        style={[
          styles.container,
          {
            backgroundColor: theme.backgroundRoot,
            paddingTop: headerHeight + Spacing.lg,
          },
        ]}
      >
        <ListLoadingSkeleton count={5} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <FlatList
        data={documents}
        renderItem={renderItem}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: headerHeight + Spacing.lg,
            paddingBottom: tabBarHeight + 80,
          },
          (!documents || documents.length === 0) && styles.emptyContent,
        ]}
        scrollIndicatorInsets={{ bottom: insets.bottom }}
        ListEmptyComponent={renderEmpty}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={refetch}
            tintColor={theme.primary}
          />
        }
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />

      <Pressable
        onPress={handleAddDocument}
        style={({ pressed }) => [
          styles.fab,
          {
            backgroundColor: theme.primary,
            bottom: tabBarHeight + Spacing.lg,
            opacity: pressed ? 0.9 : 1,
            transform: [{ scale: pressed ? 0.95 : 1 }],
          },
          Shadows.fab,
        ]}
      >
        <Feather name="plus" size={24} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    flexGrow: 1,
  },
  emptyContent: {
    justifyContent: "center",
  },
  documentItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  documentContent: {
    flex: 1,
  },
  documentName: {
    fontWeight: "500",
    marginBottom: Spacing.xs,
  },
  moreButton: {
    padding: Spacing.sm,
  },
  separator: {
    height: Spacing.sm,
  },
  fab: {
    position: "absolute",
    right: Spacing.lg,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
});
