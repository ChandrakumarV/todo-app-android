import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { BORDERS, SPACING } from "@/constants/theme";
import { TAB_ORDER } from "@/constants/todo";
import { useAppTheme } from "@/hooks/useAppTheme";
import { TodoTab } from "@/types/todo";

interface TodoTabsProps {
  activeTab: TodoTab;
  counts: Record<TodoTab, number>;
  onSelectTab: (tab: TodoTab) => void;
}

/**
 * Clean 2-tab underline bar (New & Completed) with an edge-to-edge bottom divider.
 */
export function TodoTabs({ activeTab, counts, onSelectTab }: TodoTabsProps) {
  const { colors, tabConfig } = useAppTheme();

  return (
    <View style={styles.wrapper} accessibilityRole="tablist">
      <View style={styles.row}>
        {TAB_ORDER.map((tab) => {
          const config = tabConfig[tab];
          const isActive = activeTab === tab;
          const count = counts[tab];

          return (
            <Pressable
              key={tab}
              onPress={() => onSelectTab(tab)}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={`${config.label} tab, ${count} tasks`}
              style={({ pressed }) => [
                styles.tab,
                pressed && styles.tabPressed,
              ]}
            >
              <View style={styles.tabContent}>
                <Text
                  style={[
                    styles.tabLabel,
                    isActive
                      ? { color: colors.ink, fontWeight: "700" }
                      : { color: colors.mutedInk, fontWeight: "600" },
                  ]}
                  numberOfLines={1}
                >
                  {config.label}
                </Text>

                <View
                  style={[
                    styles.countBadge,
                    {
                      backgroundColor: isActive
                        ? config.accentColor
                        : colors.inactiveBadgeBg,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.countText,
                      {
                        color: isActive
                          ? colors.activeCountText
                          : colors.mutedInk,
                      },
                    ]}
                  >
                    {count}
                  </Text>
                </View>
              </View>

              <View
                style={[
                  styles.indicator,
                  {
                    backgroundColor: isActive
                      ? config.accentColor
                      : "transparent",
                  },
                ]}
              />
            </Pressable>
          );
        })}
      </View>

      {/* Full screen-to-screen divider line */}
      <View
        style={[styles.divider, { backgroundColor: colors.borderSubtle }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: SPACING.xs,
  },
  row: {
    flexDirection: "row",
    alignItems: "flex-end",
  },
  tab: {
    flex: 1,
    paddingTop: SPACING.sm,
  },
  tabPressed: {
    opacity: 0.7,
  },
  tabContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingBottom: 10,
  },
  tabLabel: {
    fontSize: 16,
    letterSpacing: -0.1,
  },
  countBadge: {
    minWidth: 22,
    height: 22,
    paddingHorizontal: 6,
    borderRadius: BORDERS.radiusPill,
    alignItems: "center",
    justifyContent: "center",
  },
  countText: {
    fontSize: 12,
    fontWeight: "700",
  },
  indicator: {
    height: 3.5,
    borderRadius: BORDERS.radiusPill,
  },
  divider: {
    width: "100%",
    height: 1,
  },
});
