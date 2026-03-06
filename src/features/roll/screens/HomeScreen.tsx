import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { Button } from "../../../components/Button";
import { ScreenContainer } from "../../../components/ScreenContainer";
import { useTheme } from "../../../core/theme";
import { RollItem } from "../components/RollItem";
import { useRollStore } from "../roll.store";
import type { Roll } from "../roll.types";

/**
 * HomeScreen
 * Main screen showing list of created film rolls
 * Shows empty state if no rolls exist
 */
export default function HomeScreen() {
  const router = useRouter();
  const { rolls, fetchRolls, isLoading } = useRollStore();
  const { theme } = useTheme();
  const { t } = useTranslation();

  useEffect(() => {
    fetchRolls();
  }, [fetchRolls]);

  const handleRollPress = (roll: Roll) => {
    router.push({ pathname: "/roll/[id]", params: { id: roll.id } } as any);
  };

  const handleCreateRoll = () => {
    router.push("/roll-catalog" as any);
  };

  const handleNavigateToSettings = () => {
    router.push("/settings" as any);
  };

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyContent}>
        <Button
          title={t("home.empty.button")}
          onPress={handleCreateRoll}
          style={styles.emptyButton}
        />
      </View>
    </View>
  );

  const renderRollItem = ({ item }: { item: Roll }) => {
    return <RollItem roll={item} onPress={handleRollPress} />;
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        <View>
          <Text style={[styles.title, { color: theme.colors.text }]}>
            {t("home.title")}
          </Text>
          <Text
            style={[styles.subtitle, { color: theme.colors.textSecondary }]}
          >
            {t(`home.subtitle_${rolls.length === 1 ? "one" : "other"}`, {
              count: rolls.length
            })}
          </Text>
        </View>
      </View>
      <View style={styles.headerRight}>
        <TouchableOpacity
          onPress={handleNavigateToSettings}
          style={[
            styles.settingsButton,
            { backgroundColor: theme.colors.surface }
          ]}
          activeOpacity={0.7}
        >
          <Text style={styles.settingsIcon}>⚙️</Text>
        </TouchableOpacity>
        {rolls.length > 0 && (
          <Button
            title={t("home.newRoll")}
            onPress={handleCreateRoll}
            style={styles.newButton}
          />
        )}
      </View>
    </View>
  );

  if (isLoading) {
    return (
      <ScreenContainer>
        <View style={styles.centerContainer}>
          <Text
            style={[styles.loadingText, { color: theme.colors.textSecondary }]}
          >
            {t("home.loading")}
          </Text>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <View style={styles.container}>
        {rolls.length === 0 ? (
          renderEmptyState()
        ) : (
          <FlatList
            data={rolls}
            renderItem={renderRollItem}
            keyExtractor={(item) => item.id}
            ListHeaderComponent={renderHeader}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  loadingText: {
    fontSize: 16
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    paddingHorizontal: 16
  },
  headerLeft: {
    flex: 1
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8
  },
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2
  },
  settingsIcon: {
    fontSize: 20
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 4
  },
  subtitle: {
    fontSize: 16
  },
  newButton: {
    paddingVertical: 8,
    paddingHorizontal: 16
  },
  listContent: {
    paddingBottom: 20
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32
  },
  emptyContent: {
    alignItems: "center",
    maxWidth: 400
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 12,
    textAlign: "center"
  },
  emptyDescription: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 32
  },
  emptyButton: {
    minWidth: 200
  }
});
