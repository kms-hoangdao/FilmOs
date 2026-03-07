import { useRouter } from "expo-router";
import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewProps
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { FONT_SIZE, FONT_WEIGHT, SPACING, useTheme } from "../core/theme";

interface ScreenContainerProps extends ViewProps {
  children: React.ReactNode;
  showBackButton?: boolean;
  title?: string;
  rightAction?: {
    label: string;
    onPress: () => void;
  };
}

export const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  style,
  showBackButton = false,
  title,
  rightAction,
  ...props
}) => {
  const { theme } = useTheme();
  const router = useRouter();

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: theme.colors.background },
        style
      ]}
      edges={["top", "left", "right", "bottom"]}
      {...props}
    >
      {showBackButton && (
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Text
              style={[styles.backButtonText, { color: theme.colors.primary }]}
            >
              ← Back
            </Text>
          </TouchableOpacity>
          {rightAction && (
            <TouchableOpacity
              onPress={rightAction.onPress}
              style={styles.rightAction}
            >
              <Text
                style={[
                  styles.rightActionText,
                  { color: theme.colors.primary }
                ]}
              >
                {rightAction.label}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      )}
      {children}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: SPACING.LG,
    paddingVertical: SPACING.MD,
    gap: SPACING.LG
  },
  backButton: {
    paddingVertical: SPACING.XS
  },
  backButtonText: {
    fontSize: FONT_SIZE.LG,
    fontWeight: FONT_WEIGHT.SEMIBOLD
  },
  title: {
    fontSize: 18,
    fontWeight: FONT_WEIGHT.SEMIBOLD,
    flex: 1
  },
  rightAction: {
    paddingVertical: SPACING.XS
  },
  rightActionText: {
    fontSize: FONT_SIZE.LG,
    fontWeight: FONT_WEIGHT.SEMIBOLD
  }
});
