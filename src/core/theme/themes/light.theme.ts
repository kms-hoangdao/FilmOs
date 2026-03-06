import { Theme, ThemeMode } from "../theme.types";

export const lightTheme: Theme = {
  mode: ThemeMode.LIGHT,
  isDark: false,

  colors: {
    background: "#F5F1E8", // film paper
    surface: "#FFFFFF",
    card: "#FBF8F2",

    text: "#2E2A25",
    textSecondary: "#6E6458",
    textTertiary: "#9C9286",

    primary: "#B85C38", // burnt orange
    secondary: "#7A8C6D", // olive

    accent: "#C2A878", // gold beige

    border: "#D6CFC2",
    borderLight: "#E9E3D7",

    inputBackground: "#FFFFFF",
    placeholder: "#9C9286",

    success: "#6F8F72",
    warning: "#D4A373",
    error: "#B55239",
    info: "#7A8C6D",

    overlay: "rgba(0,0,0,0.6)",
    shadow: "#000000",

    badgeBackground: "#EFE7D8",
    badgeText: "#5C5246"
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32
  },

  typography: {
    fontSize: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 20,
      xl: 24,
      xxl: 32,
      xxxl: 64
    },
    fontWeight: {
      regular: "400",
      medium: "500",
      semiBold: "600",
      bold: "700"
    },
    lineHeight: {
      tight: 18,
      normal: 22,
      relaxed: 28
    }
  },

  borderRadius: {
    sm: 6,
    md: 10,
    lg: 14,
    xl: 18,
    full: 9999
  },

  shadow: {
    small: {
      shadowColor: "#000000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.04,
      shadowRadius: 2,
      elevation: 1
    },
    medium: {
      shadowColor: "#000000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 4,
      elevation: 3
    },
    large: {
      shadowColor: "#000000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 5
    }
  }
};
