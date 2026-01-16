import React from "react";
import { StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";

interface SuggestionCardProps {
  icon: keyof typeof Feather.glyphMap;
  text: string;
  onPress: () => void;
}

export function SuggestionCard({ icon, text, onPress }: SuggestionCardProps) {
  const { theme } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: theme.backgroundDefault,
          borderColor: theme.border,
          opacity: pressed ? 0.8 : 1,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
      ]}
    >
      <Feather
        name={icon}
        size={20}
        color={theme.primary}
        style={styles.icon}
      />
      <ThemedText type="small" style={styles.text} numberOfLines={2}>
        {text}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    marginBottom: Spacing.sm,
  },
  icon: {
    marginRight: Spacing.md,
  },
  text: {
    flex: 1,
    lineHeight: 20,
  },
});
