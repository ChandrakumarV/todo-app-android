import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { SpatialButton } from "@/components/ui/SpatialButton";
import { BORDERS, SPACING } from "@/constants/theme";
import { useAppTheme } from "@/hooks/useAppTheme";

interface TodoHeaderProps {
  onPressAdd: () => void;
}

/**
 * Clean header with title and a high-contrast black/white "+ Add" button.
 */
export function TodoHeader({ onPressAdd }: TodoHeaderProps) {
  const { colors } = useAppTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.ink }]}>Tasks</Text>

      <SpatialButton
        label="+ Add"
        onPress={onPressAdd}
        backgroundColor={colors.ink}
        borderColor={colors.ink}
        textColor={colors.activeCountText}
        borderRadius={BORDERS.radiusPill}
        accessibilityLabel="Add new task"
        contentStyle={styles.addButtonContent}
        labelStyle={styles.addButtonLabel}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
    gap: SPACING.sm,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    letterSpacing: -0.6,
  },
  addButtonContent: {
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  addButtonLabel: {
    fontSize: 15,
    fontWeight: "700",
  },
});
