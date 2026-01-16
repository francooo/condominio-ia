import React, { useEffect } from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
} from "react-native-reanimated";
import { useTheme } from "@/hooks/useTheme";
import { BorderRadius, Spacing } from "@/constants/theme";

interface LoadingSkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
}

export function LoadingSkeleton({
  width = "100%",
  height = 20,
  borderRadius = BorderRadius.sm,
  style,
}: LoadingSkeletonProps) {
  const { theme } = useTheme();
  const opacity = useSharedValue(0.3);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(0.7, { duration: 800, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.3, { duration: 800, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        {
          width: width as any,
          height,
          borderRadius,
          backgroundColor: theme.backgroundSecondary,
        },
        animatedStyle,
        style,
      ]}
    />
  );
}

export function ChatLoadingSkeleton() {
  return (
    <View style={styles.chatContainer}>
      <View style={styles.avatarSkeleton}>
        <LoadingSkeleton width={32} height={32} borderRadius={16} />
      </View>
      <View style={styles.bubbleSkeleton}>
        <LoadingSkeleton width="80%" height={16} style={styles.line} />
        <LoadingSkeleton width="60%" height={16} style={styles.line} />
        <LoadingSkeleton width="40%" height={16} />
      </View>
    </View>
  );
}

export function ListLoadingSkeleton({ count = 3 }: { count?: number }) {
  return (
    <View>
      {Array.from({ length: count }).map((_, index) => (
        <View key={index} style={styles.listItem}>
          <LoadingSkeleton width={48} height={48} borderRadius={24} />
          <View style={styles.listItemContent}>
            <LoadingSkeleton width="70%" height={16} style={styles.line} />
            <LoadingSkeleton width="50%" height={14} />
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  chatContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  avatarSkeleton: {
    marginRight: Spacing.sm,
  },
  bubbleSkeleton: {
    flex: 1,
    padding: Spacing.lg,
    borderRadius: BorderRadius.bubble,
    backgroundColor: "transparent",
  },
  line: {
    marginBottom: Spacing.sm,
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  listItemContent: {
    flex: 1,
    marginLeft: Spacing.md,
  },
});
