import React from "react";
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    TouchableOpacityProps
} from "react-native";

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
  return (
    <TouchableOpacity
      style={[styles.button, styles[variant], style]}
      {...props}
    >
      <Text style={[styles.text, styles[`${variant}Text`]]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center"
  },
  primary: {
    backgroundColor: "#007AFF"
  },
  secondary: {
    backgroundColor: "#8E8E93"
  },
  outline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#007AFF"
  },
  text: {
    fontSize: 16,
    fontWeight: "600"
  },
  primaryText: {
    color: "#FFFFFF"
  },
  secondaryText: {
    color: "#FFFFFF"
  },
  outlineText: {
    color: "#007AFF"
  }
});
