import React from "react";
import { StyleSheet, View, ViewProps, ViewStyle } from "react-native";
import {
  BORDER_RADIUS,
  BORDER_WIDTH,
  SHADOW,
  SPACING,
  useTheme
} from "../core/theme";

type PaddingSize = "none" | "sm" | "md" | "lg" | "xl";
type ShadowVariant = "none" | "sm" | "md" | "lg";
type BorderRadiusSize = "none" | "sm" | "md" | "lg" | "xl" | "full";

interface CardProps extends ViewProps {
  children: React.ReactNode;
  /** Padding size. Defaults to "lg" */
  padding?: PaddingSize;
  /** Shadow intensity. Defaults to "md" */
  shadow?: ShadowVariant;
  /** Border radius size. Defaults to "md" */
  radius?: BorderRadiusSize;
  /** Show border in light mode. Defaults to false */
  showBorder?: boolean;
  /** Use surface color instead of card color */
  variant?: "card" | "surface";
  /** Disable default shadow and elevation */
  flat?: boolean;
}

const PADDING_MAP: Record<PaddingSize, number> = {
  none: 0,
  sm: SPACING.SM,
  md: SPACING.MD,
  lg: SPACING.LG,
  xl: SPACING.XL
};

const SHADOW_MAP: Record<
  ShadowVariant,
  { radius: number; opacity: number; elevation: number }
> = {
  none: { radius: 0, opacity: 0, elevation: 0 },
  sm: { radius: 2, opacity: 0.05, elevation: 1 },
  md: {
    radius: SHADOW.RADIUS,
    opacity: SHADOW.OPACITY_LIGHT,
    elevation: SHADOW.ELEVATION
  },
  lg: { radius: 8, opacity: 0.15, elevation: 6 }
};

const RADIUS_MAP: Record<BorderRadiusSize, number> = {
  none: 0,
  sm: BORDER_RADIUS.SM,
  md: BORDER_RADIUS.MD,
  lg: BORDER_RADIUS.LG,
  xl: BORDER_RADIUS.XL,
  full: 9999
};

export const Card: React.FC<CardProps> = ({
  children,
  style,
  padding = "lg",
  shadow = "md",
  radius = "md",
  showBorder = false,
  variant = "card",
  flat = false,
  ...props
}) => {
  const { theme, isDark } = useTheme();

  const shadowConfig = flat ? SHADOW_MAP.none : SHADOW_MAP[shadow];
  const backgroundColor =
    variant === "surface" ? theme.colors.surface : theme.colors.card;
  const shouldShowBorder = isDark || showBorder;

  const cardStyle: ViewStyle = {
    backgroundColor,
    borderRadius: RADIUS_MAP[radius],
    padding: PADDING_MAP[padding],
    shadowColor: isDark ? theme.colors.shadow : "#000000",
    shadowOpacity: isDark ? SHADOW.OPACITY_DARK : shadowConfig.opacity,
    shadowOffset: {
      width: SHADOW.OFFSET_WIDTH,
      height: SHADOW.OFFSET_HEIGHT
    },
    shadowRadius: shadowConfig.radius,
    elevation: shadowConfig.elevation,
    borderColor: theme.colors.border,
    borderWidth: shouldShowBorder ? BORDER_WIDTH.DEFAULT : 0
  };

  return (
    <View style={[cardStyle, style]} {...props}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  // Kept for backwards compatibility if needed
  card: {
    borderRadius: BORDER_RADIUS.MD,
    padding: SPACING.LG,
    shadowOffset: { width: SHADOW.OFFSET_WIDTH, height: SHADOW.OFFSET_HEIGHT },
    shadowRadius: SHADOW.RADIUS,
    elevation: SHADOW.ELEVATION
  }
});
