import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { SPACING } from "@/constants/theme";
import { useAppTheme } from "@/hooks/useAppTheme";
import { TodoTab } from "@/types/todo";

interface TodoEmptyStateProps {
  tab: TodoTab;
}

/**
 * Clean borderless empty state displayed directly on the tab background.
 */
export function TodoEmptyState({ tab }: TodoEmptyStateProps) {
  const { colors, tabConfig } = useAppTheme();
  const config = tabConfig[tab];

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.ink }]}>
        {config.emptyTitle}
      </Text>
      <Text style={[styles.subtitle, { color: colors.mutedInk }]}>
        {config.emptySubtitle}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.xxl,
    gap: 6,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "400",
    textAlign: "center",
    lineHeight: 20,
  },
});
