import React, { useCallback } from "react";
import {
  StyleSheet,
  View,
  FlatList,
  Pressable,
  RefreshControl,
  Image,
} from "react-native";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useQuery } from "@tanstack/react-query";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { EmptyState } from "@/components/EmptyState";
import { ListLoadingSkeleton } from "@/components/LoadingSkeleton";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";

interface Chat {
  id: number;
  title: string;
  createdAt: string;
  updatedAt: string;
  lastMessage?: string;
}

export default function HistoryScreen() {
  const { theme } = useTheme();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const insets = useSafeAreaInsets();

  const {
    data: chats,
    isLoading,
    refetch,
    isRefetching,
  } = useQuery<Chat[]>({
    queryKey: ["/api/chats"],
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return "Hoje";
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Ontem";
    } else {
      return date.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "short",
      });
    }
  };

  const renderItem = useCallback(
    ({ item }: { item: Chat }) => (
      <Pressable
        style={({ pressed }) => [
          styles.chatItem,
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
            { backgroundColor: theme.backgroundSecondary },
          ]}
        >
          <Feather name="message-circle" size={20} color={theme.primary} />
        </View>
        <View style={styles.chatContent}>
          <ThemedText type="body" numberOfLines={1} style={styles.chatTitle}>
            {item.title}
          </ThemedText>
          {item.lastMessage ? (
            <ThemedText
              type="small"
              numberOfLines={1}
              style={{ color: theme.textSecondary }}
            >
              {item.lastMessage}
            </ThemedText>
          ) : null}
        </View>
        <View style={styles.chatMeta}>
          <ThemedText
            type="small"
            style={[styles.chatDate, { color: theme.textSecondary }]}
          >
            {formatDate(item.updatedAt)}
          </ThemedText>
          <Feather
            name="chevron-right"
            size={18}
            color={theme.textSecondary}
          />
        </View>
      </Pressable>
    ),
    [theme]
  );

  const renderEmpty = () => (
    <EmptyState
      image={require("../../assets/images/empty-history.png")}
      title="Nenhuma conversa ainda"
      description="Suas conversas com o assistente aparecerao aqui"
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
        data={chats}
        renderItem={renderItem}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: headerHeight + Spacing.lg,
            paddingBottom: tabBarHeight + Spacing.lg,
          },
          (!chats || chats.length === 0) && styles.emptyContent,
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
  chatItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  chatContent: {
    flex: 1,
    marginRight: Spacing.md,
  },
  chatTitle: {
    fontWeight: "500",
    marginBottom: Spacing.xs,
  },
  chatMeta: {
    alignItems: "flex-end",
  },
  chatDate: {
    marginBottom: Spacing.xs,
  },
  separator: {
    height: Spacing.sm,
  },
});
