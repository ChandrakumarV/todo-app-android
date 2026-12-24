import React from "react";
import { StyleProp, StyleSheet, Text, TextStyle, View, ViewStyle } from "react-native";

import { BORDERS } from "@/constants/theme";
import { useAppTheme } from "@/hooks/useAppTheme";

interface SpatialBadgeProps {
  label: string;
  backgroundColor?: string;
  borderColor?: string;
  textColor?: string;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
}

/**
 * Soft pill badge adapting smoothly to Light and Dark Mode.
 */
export function SpatialBadge({
  label,
  backgroundColor,
  borderColor,
  textColor,
  style,
  labelStyle,
}: SpatialBadgeProps) {
  const { colors } = useAppTheme();

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: backgroundColor ?? colors.surface,
          borderColor: borderColor ?? colors.borderSubtle,
        },
        style,
      ]}
    >
      <Text
        style={[
          styles.label,
          { color: textColor ?? colors.inkSecondary },
          labelStyle,
        ]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderWidth: BORDERS.hairline,
    borderRadius: BORDERS.radiusPill,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: "flex-start",
  },
  label: {
    fontSize: 12,
    fontWeight: "600",
  },
});
