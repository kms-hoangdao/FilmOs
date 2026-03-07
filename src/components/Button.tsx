import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps
} from "react-native";
import {
  BORDER_RADIUS,
  BORDER_WIDTH,
  FONT_SIZE,
  FONT_WEIGHT,
  SPACING,
  useTheme
} from "../core/theme";

const BUTTON_TEXT_COLOR_ON_PRIMARY = "#FFFFFF";
const BUTTON_BACKGROUND_TRANSPARENT = "transparent";

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: "primary" | "secondary" | "outline";
}

export const Button: React.FC<ButtonProps> = ({
  title,
  variant = "primary",
  style,
  ...props
}) => {
  const { theme } = useTheme();

  const getButtonStyle = () => {
    switch (variant) {
      case "primary":
        return { backgroundColor: theme.colors.primary };
      case "secondary":
        return { backgroundColor: theme.colors.secondary };
      case "outline":
        return {
          backgroundColor: BUTTON_BACKGROUND_TRANSPARENT,
          borderWidth: BORDER_WIDTH.DEFAULT,
          borderColor: theme.colors.primary
        };
      default:
        return { backgroundColor: theme.colors.primary };
    }
  };

  const getTextStyle = () => {
    if (variant === "outline") {
      return { color: theme.colors.primary };
    }
    return {
      color: theme.isDark ? theme.colors.text : BUTTON_TEXT_COLOR_ON_PRIMARY
    };
  };

  return (
    <TouchableOpacity
      style={[styles.button, getButtonStyle(), style]}
      {...props}
    >
      <Text style={[styles.text, getTextStyle()]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: SPACING.MD,
    paddingHorizontal: SPACING.XL,
    borderRadius: BORDER_RADIUS.SM,
    alignItems: "center",
    justifyContent: "center"
  },
  text: {
    fontSize: FONT_SIZE.LG,
    fontWeight: FONT_WEIGHT.SEMIBOLD
  }
});
