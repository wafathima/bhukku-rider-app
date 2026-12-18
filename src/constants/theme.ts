import "@/global.css";
import { Platform } from "react-native";

export const Colors = {
  light: {
    text: "#000000",
    background: "#ffffff",
    backgroundElement: "#F0F0F3",
    backgroundSelected: "#E0E1E6",
    textSecondary: "#60646C",
  },
  dark: {
    text: "#ffffff",
    background: "#000000",
    backgroundElement: "#212225",
    backgroundSelected: "#2E3135",
    textSecondary: "#B0B4BA",
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

// Font configuration with a safe fallback
export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "var(--font-display)",
    serif: "var(--font-serif)",
    rounded: "var(--font-rounded)",
    mono: "var(--font-mono)",
  },
}) ?? {
  sans: "normal",
  serif: "serif",
  rounded: "normal",
  mono: "monospace",
};

// Bhukku Admin Design Theme
export const BhukkuColors = {
  background: "#FFFDF5",
  surface: "#FFFFFF",
  primary: "#FFD16A",
  primaryLight: "#FFF2CC",
  text: "#4B261D",
  textSecondary: "#796D65",
  border: "#EFE7D8",
  success: "#3B9B55",
  danger: "#D9534F",
} as const;

export const BhukkuRadius = {
  small: 8,
  medium: 12,
  large: 16,
  pill: 30,
} as const;

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset =
  Platform.select({
    ios: 50,
    android: 80,
  }) ?? 0;

export const MaxContentWidth = 800;
