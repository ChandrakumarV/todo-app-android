import { useMemo } from "react";
import { useColorScheme } from "react-native";

import { DARK_COLORS, LIGHT_COLORS } from "@/constants/theme";
import { getTabConfig } from "@/constants/todo";

/**
 * Returns the active light/dark palette and matching tab configs
 * automatically synced with the device's system appearance.
 */
export function useAppTheme() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const colors = isDark ? DARK_COLORS : LIGHT_COLORS;

  const tabConfig = useMemo(() => getTabConfig(colors), [colors]);

  return {
    isDark,
    colors,
    tabConfig,
  };
}
