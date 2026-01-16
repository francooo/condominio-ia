import { Platform } from "react-native";

// Design Guidelines: Condominium AI Assistant
// Professional/Editorial aesthetic - Clean, trustworthy, institutional yet approachable

export const Colors = {
  light: {
    // Primary colors from design guidelines
    primary: "#1E3A8A",
    primaryLight: "#3B82F6",
    accent: "#10B981",
    warning: "#F59E0B",
    error: "#EF4444",
    
    // Text colors
    text: "#1E293B",
    textSecondary: "#64748B",
    buttonText: "#FFFFFF",
    
    // Background colors (elevation system)
    backgroundRoot: "#F8FAFC",
    backgroundDefault: "#FFFFFF",
    backgroundSecondary: "#F1F5F9",
    backgroundTertiary: "#E2E8F0",
    
    // Chat bubbles
    aiBubble: "#EEF2FF",
    userBubble: "#1E3A8A",
    
    // UI elements
    border: "#E2E8F0",
    link: "#1E3A8A",
    tabIconDefault: "#64748B",
    tabIconSelected: "#1E3A8A",
    
    // Cards
    cardBorder: "#E2E8F0",
    cardShadow: "rgba(0, 0, 0, 0.05)",
  },
  dark: {
    // Primary colors
    primary: "#3B82F6",
    primaryLight: "#60A5FA",
    accent: "#34D399",
    warning: "#FBBF24",
    error: "#F87171",
    
    // Text colors
    text: "#F1F5F9",
    textSecondary: "#94A3B8",
    buttonText: "#FFFFFF",
    
    // Background colors (elevation system)
    backgroundRoot: "#0F172A",
    backgroundDefault: "#1E293B",
    backgroundSecondary: "#334155",
    backgroundTertiary: "#475569",
    
    // Chat bubbles
    aiBubble: "#1E293B",
    userBubble: "#3B82F6",
    
    // UI elements
    border: "#334155",
    link: "#3B82F6",
    tabIconDefault: "#64748B",
    tabIconSelected: "#3B82F6",
    
    // Cards
    cardBorder: "#334155",
    cardShadow: "rgba(0, 0, 0, 0.3)",
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 40,
  "5xl": 48,
  inputHeight: 48,
  buttonHeight: 52,
};

export const BorderRadius = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  "2xl": 32,
  "3xl": 40,
  full: 9999,
  // Chat bubbles
  bubble: 18,
};

export const Typography = {
  h1: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: "700" as const,
  },
  h2: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: "700" as const,
  },
  h3: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: "600" as const,
  },
  h4: {
    fontSize: 17,
    lineHeight: 24,
    fontWeight: "600" as const,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "400" as const,
  },
  small: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "400" as const,
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "500" as const,
  },
  link: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "400" as const,
  },
};

export const Shadows = {
  small: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  medium: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  large: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  fab: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
};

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
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
