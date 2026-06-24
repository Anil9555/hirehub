// Design System Types and Tokens for HireHub AI

export const COLORS = {
  // Primary
  primary: {
    50: "#F5F3FF",
    100: "#EDE9FE",
    200: "#DDD6FE",
    300: "#C4B5FD",
    400: "#A78BFA",
    500: "#8B5CF6",
    600: "#7C3AED",
    700: "#6D28D9",
    800: "#5B21B6",
    900: "#4F46E5",
  },

  // Secondary (Violet)
  secondary: {
    50: "#FAF5FF",
    100: "#F3E8FF",
    200: "#E9D5FF",
    300: "#D8B4FE",
    400: "#C084FC",
    500: "#A855F7",
    600: "#9333EA",
    700: "#7E22CE",
    800: "#6B21A8",
    900: "#7C3AED",
  },

  // Accent (Cyan)
  accent: {
    50: "#ECFDFD",
    100: "#CFFAFE",
    200: "#A5F3FC",
    300: "#67E8F9",
    400: "#22D3EE",
    500: "#06B6D4",
    600: "#0891B2",
    700: "#0E7490",
    800: "#155E75",
    900: "#164E63",
  },

  // Semantic
  success: "#10B981",
  warning: "#F59E0B",
  danger: "#EF4444",
  info: "#3B82F6",

  // Neutral
  background: "#F8FAFC",
  surface: "#FFFFFF",
  surfaceDark: "#F1F5F9",
  border: "#E2E8F0",
  borderDark: "#CBD5E1",

  // Dark Mode
  dark: {
    background: "#0F172A",
    surface: "#1E293B",
    surfaceLight: "#334155",
    border: "#475569",
    text: "#F1F5F9",
    textMuted: "#94A3B8",
  },

  // Text
  text: {
    primary: "#0F172A",
    secondary: "#64748B",
    muted: "#94A3B8",
    inverse: "#F8FAFC",
  },
};

export const SPACING = {
  0: "0px",
  1: "4px",
  2: "8px",
  3: "12px",
  4: "16px",
  5: "20px",
  6: "24px",
  7: "28px",
  8: "32px",
  9: "36px",
  10: "40px",
  12: "48px",
  16: "64px",
  20: "80px",
  24: "96px",
};

export const BORDER_RADIUS = {
  none: "0px",
  sm: "4px",
  base: "8px",
  md: "12px",
  lg: "16px",
  xl: "20px",
  full: "9999px",
};

export const TYPOGRAPHY = {
  // Headings
  h1: {
    fontSize: "3.5rem",
    fontWeight: 700,
    lineHeight: "1.1",
    letterSpacing: "-0.02em",
  },
  h2: {
    fontSize: "2.25rem",
    fontWeight: 700,
    lineHeight: "1.2",
    letterSpacing: "-0.01em",
  },
  h3: {
    fontSize: "1.875rem",
    fontWeight: 700,
    lineHeight: "1.2",
  },
  h4: {
    fontSize: "1.5rem",
    fontWeight: 600,
    lineHeight: "1.3",
  },
  h5: {
    fontSize: "1.25rem",
    fontWeight: 600,
    lineHeight: "1.4",
  },
  h6: {
    fontSize: "1.125rem",
    fontWeight: 600,
    lineHeight: "1.4",
  },

  // Body
  body: {
    lg: {
      fontSize: "1.125rem",
      fontWeight: 400,
      lineHeight: "1.75",
    },
    base: {
      fontSize: "1rem",
      fontWeight: 400,
      lineHeight: "1.5",
    },
    sm: {
      fontSize: "0.875rem",
      fontWeight: 400,
      lineHeight: "1.5",
    },
    xs: {
      fontSize: "0.75rem",
      fontWeight: 400,
      lineHeight: "1.5",
    },
  },

  // Labels
  label: {
    fontSize: "0.875rem",
    fontWeight: 500,
    lineHeight: "1.5",
  },
  labelSmall: {
    fontSize: "0.75rem",
    fontWeight: 500,
    lineHeight: "1.5",
  },
};

export const SHADOWS = {
  none: "none",
  xs: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
  sm: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
  base: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
  md: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
  lg: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
  xl: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",

  // Glass effect (soft)
  glass: "0 8px 32px 0 rgba(0, 0, 0, 0.1)",
};

export const TRANSITIONS = {
  fast: "all 150ms ease-in-out",
  base: "all 250ms ease-in-out",
  slow: "all 350ms ease-in-out",
};

export const Z_INDEX = {
  hide: -1,
  base: 0,
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
};
