import React from "react";
import { StyleSheet, View, ViewProps } from "react-native";
import { useTheme } from "../core/theme";

const SHADOW_COLOR_LIGHT = "#000000";
const SHADOW_OPACITY_DARK = 0.3;
const SHADOW_OPACITY_LIGHT = 0.1;
const BORDER_WIDTH_DARK = 1;
const BORDER_WIDTH_LIGHT = 0;

interface CardProps extends ViewProps {
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ children, style, ...props }) => {
  const { theme, isDark } = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.card,
          shadowColor: isDark ? theme.colors.shadow : SHADOW_COLOR_LIGHT,
          shadowOpacity: isDark ? SHADOW_OPACITY_DARK : SHADOW_OPACITY_LIGHT,
          borderColor: theme.colors.border,
          borderWidth: isDark ? BORDER_WIDTH_DARK : BORDER_WIDTH_LIGHT
        },
        style
      ]}
      {...props}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 16,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3
  }
});
