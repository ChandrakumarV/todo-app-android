/**
 * Color-psychology theme palettes for both Light Mode and Dark Mode.
 * Dynamic tab backgrounds:
 * - New: calm blue
 * - Completed: peaceful green
 */
export interface AppColors {
  bgNew: string;
  bgCompleted: string;
  background: string;

  surface: string;
  surfaceSubtle: string;
  surfaceDisabled: string;
  modalOverlay: string;

  borderSubtle: string;
  borderCard: string;
  borderStrong: string;

  ink: string;
  inkSecondary: string;
  mutedInk: string;
  disabledInk: string;

  // New (Blue)
  blue: string;
  blueSoft: string;
  blueBorder: string;

  // Completed (Green)
  green: string;
  greenAccent: string;
  greenSoft: string;
  greenBorder: string;

  // Delete (Rose)
  rose: string;
  roseSoft: string;
  roseBorder: string;

  // Misc
  inactiveBadgeBg: string;
  chevronBg: string;
  shadowColor: string;
  shadowOpacity: number;
  cardElevation: number;
  activeCountText: string;
}

export const LIGHT_COLORS: AppColors = {
  bgNew: "#EBF5FF",       // Light blue: calm planning & clarity
  bgCompleted: "#E8F8EE", // Light green: relief & accomplishment
  background: "#EBF5FF",

  surface: "#FFFFFF",
  surfaceSubtle: "#F4F9FF",
  surfaceDisabled: "#E2E8F0",
  modalOverlay: "rgba(15, 23, 42, 0.40)",

  borderSubtle: "rgba(15, 23, 42, 0.10)",
  borderCard: "rgba(15, 23, 42, 0.12)",
  borderStrong: "rgba(15, 23, 42, 0.22)",

  ink: "#0F172A",
  inkSecondary: "#334155",
  mutedInk: "#64748B",
  disabledInk: "#94A3B8",

  blue: "#2563EB",
  blueSoft: "#DBEAFE",
  blueBorder: "#93C5FD",

  green: "#15803D",
  greenAccent: "#16A34A",
  greenSoft: "#DCFCE7",
  greenBorder: "#86EFAC",

  rose: "#BE123C",
  roseSoft: "#FFE4E6",
  roseBorder: "#FDA4AF",

  inactiveBadgeBg: "rgba(15, 23, 42, 0.08)",
  chevronBg: "rgba(15, 23, 42, 0.05)",
  shadowColor: "#0F172A",
  shadowOpacity: 0.06,
  cardElevation: 2,
  activeCountText: "#FFFFFF",
};

export const DARK_COLORS: AppColors = {
  bgNew: "#0F1D33",       // Deep calm blue
  bgCompleted: "#0C2218", // Deep peaceful green
  background: "#0F1D33",

  // Opaque card surfaces prevent Android elevation bleed-through artifacts.
  surface: "#18263C",
  surfaceSubtle: "#142133",
  surfaceDisabled: "#243247",
  modalOverlay: "rgba(2, 6, 23, 0.68)",

  borderSubtle: "rgba(255, 255, 255, 0.10)",
  borderCard: "rgba(255, 255, 255, 0.12)",
  borderStrong: "rgba(255, 255, 255, 0.24)",

  ink: "#F8FAFC",
  inkSecondary: "#CBD5E1",
  mutedInk: "#94A3B8",
  disabledInk: "#64748B",

  blue: "#60A5FA",
  blueSoft: "#1B3358",
  blueBorder: "rgba(147, 197, 253, 0.45)",

  green: "#4ADE80",
  greenAccent: "#22C55E",
  greenSoft: "#133926",
  greenBorder: "rgba(134, 239, 172, 0.45)",

  rose: "#FDA4AF",
  roseSoft: "#3E1D28",
  roseBorder: "rgba(253, 164, 175, 0.45)",

  inactiveBadgeBg: "rgba(255, 255, 255, 0.12)",
  chevronBg: "rgba(255, 255, 255, 0.08)",
  shadowColor: "#000000",
  shadowOpacity: 0,
  cardElevation: 0,
  activeCountText: "#0F172A",
};

export const BORDERS = {
  hairline: 1,
  radiusSm: 12,
  radiusMd: 16,
  radiusLg: 20,
  radiusPill: 999,
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
} as const;
