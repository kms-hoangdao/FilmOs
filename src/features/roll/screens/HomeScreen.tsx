import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { Button } from "../../../components/Button";
import { Card } from "../../../components/Card";
import { ScreenContainer } from "../../../components/ScreenContainer";
import { useTheme } from "../../../core/theme";
import { formatDate } from "../../../utils/date";
import {
  getPhotoCountByRoll,
  getPhotoPreviewsByRoll
} from "../roll.repository";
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

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyContent}>
        <Text style={styles.emptyIcon}>{t("home.empty.icon")}</Text>
        <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>
          {t("home.empty.title")}
        </Text>
        <Text
          style={[
            styles.emptyDescription,
            { color: theme.colors.textSecondary }
          ]}
        >
          {t("home.empty.description")}
        </Text>
        <Button
          title={t("home.empty.button")}
          onPress={handleCreateRoll}
          style={styles.emptyButton}
        />
      </View>
    </View>
  );

  const renderRollItem = ({ item }: { item: Roll }) => {
    const photoCount = getPhotoCountByRoll(item.id);
    const photosPreviews = getPhotoPreviewsByRoll(item.id, 4);

    return (
      <TouchableOpacity
        onPress={() => handleRollPress(item)}
        activeOpacity={0.7}
      >
        <Card style={styles.rollCard}>
          <View style={styles.rollHeader}>
            <View style={styles.rollTitleContainer}>
              <Text style={[styles.rollBrand, { color: theme.colors.text }]}>
                {item.filmBrand}
              </Text>
              <Text
                style={[
                  styles.rollModel,
                  { color: theme.colors.textSecondary }
                ]}
              >
                {item.filmModel}
              </Text>
            </View>
            <View
              style={[
                styles.isoBadge,
                { backgroundColor: theme.colors.primary }
              ]}
            >
              <Text style={styles.isoText}>
                {t("home.card.iso", { iso: item.iso })}
              </Text>
            </View>
          </View>

          {photosPreviews.length > 0 && (
            <View style={styles.photoPreviewContainer}>
              {photosPreviews.map((photo, index) => (
                <Image
                  key={photo.id}
                  source={{ uri: photo.imageUri }}
                  style={[
                    styles.photoPreview,
                    index < photosPreviews.length - 1 &&
                      styles.photoPreviewSpacing
                  ]}
                  resizeMode="cover"
                />
              ))}
              {photoCount > 4 && (
                <View style={styles.morePhotosOverlay}>
                  <Text style={styles.morePhotosText}>+{photoCount - 4}</Text>
                </View>
              )}
            </View>
          )}

          {photoCount > 0 && (
            <View
              style={[
                styles.photoCountBadge,
                { backgroundColor: theme.colors.surface }
              ]}
            >
              <Text
                style={[
                  styles.photoCountText,
                  { color: theme.colors.textTertiary }
                ]}
              >
                📷{" "}
                {t(`home.card.photo_${photoCount === 1 ? "one" : "other"}`, {
                  count: photoCount
                })}
              </Text>
            </View>
          )}

          <View style={styles.rollDetails}>
            <View style={styles.detailRow}>
              <Text
                style={[
                  styles.detailLabel,
                  { color: theme.colors.textSecondary }
                ]}
              >
                {t("home.card.exposures")}
              </Text>
              <Text style={[styles.detailValue, { color: theme.colors.text }]}>
                {item.totalExposures}
              </Text>
            </View>

            {!!item.dateLoaded && (
              <View style={styles.detailRow}>
                <Text
                  style={[
                    styles.detailLabel,
                    { color: theme.colors.textSecondary }
                  ]}
                >
                  {t("home.card.loaded")}
                </Text>
                <Text
                  style={[styles.detailValue, { color: theme.colors.text }]}
                >
                  {formatDate(item.dateLoaded)}
                </Text>
              </View>
            )}

            {!!item.location && (
              <View style={styles.detailRow}>
                <Text
                  style={[
                    styles.detailLabel,
                    { color: theme.colors.textSecondary }
                  ]}
                >
                  {t("home.card.location")}
                </Text>
                <Text
                  style={[styles.detailValue, { color: theme.colors.text }]}
                  numberOfLines={1}
                >
                  {item.location}
                </Text>
              </View>
            )}

            {!!item.aperture && (
              <View style={styles.detailRow}>
                <Text
                  style={[
                    styles.detailLabel,
                    { color: theme.colors.textSecondary }
                  ]}
                >
                  {t("home.card.aperture")}
                </Text>
                <Text
                  style={[styles.detailValue, { color: theme.colors.text }]}
                >
                  {item.aperture}
                </Text>
              </View>
            )}

            {!!item.shutterSpeed && (
              <View style={styles.detailRow}>
                <Text
                  style={[
                    styles.detailLabel,
                    { color: theme.colors.textSecondary }
                  ]}
                >
                  {t("home.card.shutter")}
                </Text>
                <Text
                  style={[styles.detailValue, { color: theme.colors.text }]}
                >
                  {item.shutterSpeed}
                </Text>
              </View>
            )}
          </View>

          {!!item.note && (
            <View
              style={[
                styles.noteContainer,
                { backgroundColor: theme.colors.surface }
              ]}
            >
              <Text
                style={[styles.noteText, { color: theme.colors.textTertiary }]}
                numberOfLines={2}
              >
                {item.note}
              </Text>
            </View>
          )}

          <View
            style={[styles.rollFooter, { borderTopColor: theme.colors.border }]}
          >
            <Text
              style={[
                styles.createdDate,
                { color: theme.colors.textSecondary }
              ]}
            >
              {t("home.card.created", { date: formatDate(item.createdAt) })}
            </Text>
          </View>
        </Card>
      </TouchableOpacity>
    );
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <View>
        <Text style={[styles.title, { color: theme.colors.text }]}>
          {t("home.title")}
        </Text>
        <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
          {t(`home.subtitle_${rolls.length === 1 ? "one" : "other"}`, {
            count: rolls.length
          })}
        </Text>
      </View>
      {rolls.length > 0 && (
        <Button
          title={t("home.newRoll")}
          onPress={handleCreateRoll}
          style={styles.newButton}
        />
      )}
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
  rollCard: {
    marginHorizontal: 16,
    marginBottom: 16
  },
  photoPreviewContainer: {
    flexDirection: "row",
    marginBottom: 12,
    borderRadius: 8,
    overflow: "hidden",
    position: "relative"
  },
  photoPreview: {
    flex: 1,
    height: 120,
    backgroundColor: "#F2F2F7"
  },
  photoPreviewSpacing: {
    marginRight: 2
  },
  morePhotosOverlay: {
    position: "absolute",
    right: 0,
    top: 0,
    bottom: 0,
    width: "25%",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "center",
    alignItems: "center"
  },
  morePhotosText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700"
  },
  photoCountBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: "flex-start",
    marginBottom: 12
  },
  photoCountText: {
    fontSize: 13,
    fontWeight: "500"
  },
  rollHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12
  },
  rollTitleContainer: {
    flex: 1,
    marginRight: 12
  },
  rollBrand: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 2
  },
  rollModel: {
    fontSize: 16
  },
  isoBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12
  },
  isoText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF"
  },
  rollDetails: {
    marginBottom: 12
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6
  },
  detailLabel: {
    fontSize: 14,
    flex: 1
  },
  detailValue: {
    fontSize: 14,
    fontWeight: "500",
    flex: 2,
    textAlign: "right"
  },
  noteContainer: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 12
  },
  noteText: {
    fontSize: 14,
    lineHeight: 20
  },
  rollFooter: {
    borderTopWidth: 1,
    paddingTop: 8
  },
  createdDate: {
    fontSize: 12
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
