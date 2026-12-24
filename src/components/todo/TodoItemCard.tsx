import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { SpatialButton } from "@/components/ui/SpatialButton";
import { SpatialCard } from "@/components/ui/SpatialCard";
import { BORDERS, SPACING } from "@/constants/theme";
import { useAppTheme } from "@/hooks/useAppTheme";
import { TodoItem } from "@/types/todo";

interface TodoItemCardProps {
  item: TodoItem;
  onToggleCompleted: (id: string, isCompleted: boolean) => void;
  onDelete: (id: string) => void;
}

/**
 * Simple expandable task card:
 * - New (isCompleted: false): checkbox before title to complete; tap card to expand Delete.
 * - Completed (isCompleted: true): clean crossed-out title; tap card to expand Move to New & Delete.
 */
export function TodoItemCard({
  item,
  onToggleCompleted,
  onDelete,
}: TodoItemCardProps) {
  const { colors, tabConfig } = useAppTheme();
  const [expanded, setExpanded] = useState(false);

  const isCompleted = item.isCompleted;
  const activeBorder = isCompleted
    ? tabConfig.completed.borderColor
    : tabConfig.new.borderColor;

  const toggleExpanded = () => setExpanded((prev) => !prev);

  return (
    <SpatialCard
      backgroundColor={colors.surface}
      borderColor={expanded ? activeBorder : colors.borderCard}
      borderRadius={BORDERS.radiusLg}
      contentStyle={styles.cardContent}
    >
      {/* Main row: checkbox before title + tappable title/chevron to expand */}
      <View style={styles.headerRow}>
        {!isCompleted ? (
          <Pressable
            onPress={() => onToggleCompleted(item.id, true)}
            hitSlop={10}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: false }}
            accessibilityLabel={`Mark ${item.title} as Completed`}
            style={({ pressed }) => [
              styles.checkCircle,
              {
                backgroundColor: "transparent",
                borderColor: colors.borderStrong,
              },
              pressed && styles.checkboxPressed,
            ]}
          />
        ) : null}

        <Pressable
          onPress={toggleExpanded}
          accessibilityRole="button"
          accessibilityLabel={`${item.title}. ${expanded ? "Tap to hide options" : "Tap for more options"}`}
          style={styles.titleRow}
        >
          <Text
            style={[
              styles.title,
              { color: isCompleted ? colors.mutedInk : colors.ink },
              isCompleted && styles.completedTitle,
            ]}
          >
            {item.title}
          </Text>

          <View
            style={[
              styles.chevronCircle,
              {
                backgroundColor: colors.chevronBg,
                borderColor: colors.borderSubtle,
              },
            ]}
          >
            <Text style={[styles.chevronText, { color: colors.inkSecondary }]}>
              {expanded ? "−" : "+"}
            </Text>
          </View>
        </Pressable>
      </View>

      {/* Expandable secondary actions */}
      {expanded ? (
        <View
          style={[
            styles.expandedSection,
            { borderTopColor: colors.borderSubtle },
          ]}
        >
          {isCompleted ? (
            <SpatialButton
              label="Move to New"
              onPress={() => onToggleCompleted(item.id, false)}
              backgroundColor={colors.blueSoft}
              borderColor={colors.blueBorder}
              textColor={colors.blue}
              borderRadius={BORDERS.radiusPill}
              accessibilityLabel={`Move ${item.title} back to New`}
              style={styles.actionButton}
              contentStyle={styles.secondaryContent}
              labelStyle={styles.secondaryLabel}
            />
          ) : null}

          <SpatialButton
            label="Delete"
            onPress={() => onDelete(item.id)}
            backgroundColor={colors.roseSoft}
            borderColor={colors.roseBorder}
            textColor={colors.rose}
            borderRadius={BORDERS.radiusPill}
            accessibilityLabel={`Delete ${item.title}`}
            style={styles.actionButton}
            contentStyle={styles.secondaryContent}
            labelStyle={styles.secondaryLabel}
          />
        </View>
      ) : null}
    </SpatialCard>
  );
}

const styles = StyleSheet.create({
  cardContent: {
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
  },
  titleRow: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },
  checkCircle: {
    width: 26,
    height: 26,
    borderRadius: 8,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.92 }],
  },
  title: {
    flex: 1,
    fontSize: 17,
    fontWeight: "600",
    lineHeight: 24,
  },
  completedTitle: {
    textDecorationLine: "line-through",
  },
  chevronCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: BORDERS.hairline,
    alignItems: "center",
    justifyContent: "center",
  },
  chevronText: {
    fontSize: 16,
    fontWeight: "600",
    lineHeight: 18,
  },
  expandedSection: {
    flexDirection: "row",
    gap: SPACING.sm,
    borderTopWidth: BORDERS.hairline,
    paddingTop: SPACING.md,
  },
  actionButton: {
    flex: 1,
  },
  secondaryContent: {
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  secondaryLabel: {
    fontSize: 13,
    fontWeight: "700",
  },
});
