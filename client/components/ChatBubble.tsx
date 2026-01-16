import React from "react";
import { StyleSheet, View, Image } from "react-native";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";

interface ChatBubbleProps {
  message: string;
  isUser: boolean;
  timestamp?: Date;
  showAvatar?: boolean;
}

export function ChatBubble({
  message,
  isUser,
  timestamp,
  showAvatar = true,
}: ChatBubbleProps) {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, isUser && styles.userContainer]}>
      {!isUser && showAvatar ? (
        <Image
          source={require("../../assets/images/ai-avatar.png")}
          style={styles.avatar}
        />
      ) : null}
      <View
        style={[
          styles.bubble,
          isUser
            ? [styles.userBubble, { backgroundColor: theme.userBubble }]
            : [styles.aiBubble, { backgroundColor: theme.aiBubble }],
        ]}
      >
        <ThemedText
          type="body"
          style={[
            styles.message,
            isUser && { color: "#FFFFFF" },
          ]}
        >
          {message}
        </ThemedText>
        {timestamp ? (
          <ThemedText
            type="small"
            style={[
              styles.timestamp,
              isUser
                ? { color: "rgba(255, 255, 255, 0.7)" }
                : { color: theme.textSecondary },
            ]}
          >
            {timestamp.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </ThemedText>
        ) : null}
      </View>
      {isUser && showAvatar ? <View style={styles.avatarPlaceholder} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginVertical: Spacing.xs,
    paddingHorizontal: Spacing.lg,
  },
  userContainer: {
    justifyContent: "flex-end",
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: Spacing.sm,
  },
  avatarPlaceholder: {
    width: 32,
    marginLeft: Spacing.sm,
  },
  bubble: {
    maxWidth: "75%",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.bubble,
  },
  userBubble: {
    borderBottomRightRadius: Spacing.xs,
  },
  aiBubble: {
    borderBottomLeftRadius: Spacing.xs,
  },
  message: {
    lineHeight: 22,
  },
  timestamp: {
    marginTop: Spacing.xs,
    fontSize: 11,
    alignSelf: "flex-end",
  },
});
