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
import { useTheme } from "../core/theme";

interface ScreenContainerProps extends ViewProps {
  children: React.ReactNode;
  showBackButton?: boolean;
  title?: string;
}

export const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  style,
  showBackButton = false,
  title,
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
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 16
  },
  backButton: {
    paddingVertical: 4
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: "600"
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    flex: 1
  }
});
