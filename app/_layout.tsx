import { Stack } from "expo-router";
import { useEffect } from "react";
import { runMigrations } from "../src/core/database/migrations";
import "../src/core/i18n/i18n.config";
import { ThemeProvider, useTheme } from "../src/core/theme";

function RootStack() {
  const { theme } = useTheme();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.colors.background }
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="create-roll" />
      <Stack.Screen name="roll/[id]" />
      <Stack.Screen name="settings" />
    </Stack>
  );
}

export default function RootLayout() {
  useEffect(() => {
    // Run database migrations on app start
    runMigrations();
  }, []);

  return (
    <ThemeProvider>
      <RootStack />
    </ThemeProvider>
  );
}
