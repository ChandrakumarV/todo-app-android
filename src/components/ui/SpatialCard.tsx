import React from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";

import { BORDERS } from "@/constants/theme";
import { useAppTheme } from "@/hooks/useAppTheme";

interface SpatialCardProps {
  children: React.ReactNode;
  backgroundColor?: string;
  borderColor?: string;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
}

/**
 * Clean elevated card adapting smoothly to Light and Dark Mode.
 * Uses opaque dark surface with elevation 0 in dark mode to avoid Android shadow bleed.
 */
export function SpatialCard({
  children,
  backgroundColor,
  borderColor,
  borderRadius = BORDERS.radiusLg,
  style,
  contentStyle,
}: SpatialCardProps) {
  const { colors } = useAppTheme();

  return (
    <View
      style={[
        styles.outer,
        {
          borderRadius,
          backgroundColor: backgroundColor ?? colors.surface,
          borderColor: borderColor ?? colors.borderCard,
          shadowColor: colors.shadowColor,
          shadowOpacity: colors.shadowOpacity,
          elevation: colors.cardElevation,
        },
        style,
      ]}
    >
      <View style={[styles.content, contentStyle]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    borderWidth: BORDERS.hairline,
    overflow: "hidden",
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 14,
  },
  content: {
    flexShrink: 1,
  },
});
