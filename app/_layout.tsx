import { Stack } from "expo-router";
import { useEffect } from "react";
import { runMigrations } from "../src/core/database/migrations";
import { ThemeProvider } from "../src/core/theme";
import "../src/core/i18n/i18n.config";

export default function RootLayout() {
  useEffect(() => {
    // Run database migrations on app start
    runMigrations();
  }, []);

  return (
    <ThemeProvider>
      <Stack>
        <Stack.Screen name="index" options={{ title: "Roll List" }} />
        <Stack.Screen name="create-roll" options={{ title: "Create Roll" }} />
        <Stack.Screen name="roll/[id]" options={{ title: "Roll Detail" }} />
        <Stack.Screen name="settings" options={{ title: "Settings" }} />
      </Stack>
    </ThemeProvider>
  );
}
