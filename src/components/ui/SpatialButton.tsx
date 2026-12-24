import React from "react";
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  ViewStyle,
} from "react-native";

import { BORDERS } from "@/constants/theme";
import { useAppTheme } from "@/hooks/useAppTheme";

interface SpatialButtonProps {
  label?: string;
  children?: React.ReactNode;
  onPress: () => void;
  backgroundColor?: string;
  borderColor?: string;
  textColor?: string;
  borderRadius?: number;
  disabled?: boolean;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
}

/**
 * Reusable calm pill/capsule button adapting smoothly to Light and Dark Mode.
 */
export function SpatialButton({
  label,
  children,
  onPress,
  backgroundColor,
  borderColor,
  textColor,
  borderRadius = BORDERS.radiusPill,
  disabled = false,
  accessibilityLabel,
  style,
  contentStyle,
  labelStyle,
}: SpatialButtonProps) {
  const { colors } = useAppTheme();

  const effectiveBackground = disabled
    ? colors.surfaceDisabled
    : backgroundColor ?? colors.surface;
  const effectiveBorderColor = disabled
    ? colors.borderSubtle
    : borderColor ?? colors.borderCard;
  const effectiveTextColor = disabled
    ? colors.disabledInk
    : textColor ?? colors.ink;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.surface,
        {
          backgroundColor: effectiveBackground,
          borderColor: effectiveBorderColor,
          borderRadius,
          opacity: pressed && !disabled ? 0.85 : 1,
          transform: [{ scale: pressed && !disabled ? 0.97 : 1 }],
        },
        style,
        contentStyle,
      ]}
    >
      {children ?? (
        <Text
          style={[styles.label, { color: effectiveTextColor }, labelStyle]}
          numberOfLines={1}
        >
          {label}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  surface: {
    borderWidth: BORDERS.hairline,
    paddingHorizontal: 14,
    paddingVertical: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 0.1,
  },
});
