import { useRouter } from "expo-router";
import React, { useEffect } from "react";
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
        <Text style={styles.emptyIcon}>📷</Text>
        <Text style={styles.emptyTitle}>No Film Rolls Yet</Text>
        <Text style={styles.emptyDescription}>
          Start documenting your analog photography journey by creating your
          first film roll.
        </Text>
        <Button
          title="Create Your First Roll"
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
              <Text style={styles.rollBrand}>{item.filmBrand}</Text>
              <Text style={styles.rollModel}>{item.filmModel}</Text>
            </View>
            <View style={styles.isoBadge}>
              <Text style={styles.isoText}>ISO {item.iso}</Text>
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
            <View style={styles.photoCountBadge}>
              <Text style={styles.photoCountText}>
                📷 {photoCount} {photoCount === 1 ? "photo" : "photos"}
              </Text>
            </View>
          )}

          <View style={styles.rollDetails}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Exposures:</Text>
              <Text style={styles.detailValue}>{item.totalExposures}</Text>
            </View>

            {!!item.dateLoaded && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Loaded:</Text>
                <Text style={styles.detailValue}>
                  {formatDate(item.dateLoaded)}
                </Text>
              </View>
            )}

            {!!item.location && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Location:</Text>
                <Text style={styles.detailValue} numberOfLines={1}>
                  {item.location}
                </Text>
              </View>
            )}

            {!!item.aperture && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Aperture:</Text>
                <Text style={styles.detailValue}>{item.aperture}</Text>
              </View>
            )}

            {!!item.shutterSpeed && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Shutter:</Text>
                <Text style={styles.detailValue}>{item.shutterSpeed}</Text>
              </View>
            )}
          </View>

          {!!item.note && (
            <View style={styles.noteContainer}>
              <Text style={styles.noteText} numberOfLines={2}>
                {item.note}
              </Text>
            </View>
          )}

          <View style={styles.rollFooter}>
            <Text style={styles.createdDate}>
              Created {formatDate(item.createdAt)}
            </Text>
          </View>
        </Card>
      </TouchableOpacity>
    );
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <View>
        <Text style={styles.title}>Film Rolls</Text>
        <Text style={styles.subtitle}>
          {rolls.length} {rolls.length === 1 ? "roll" : "rolls"}
        </Text>
      </View>
      {rolls.length > 0 && (
        <Button
          title="New Roll"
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
          <Text style={styles.loadingText}>Loading rolls...</Text>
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
    fontSize: 16,
    color: "#8E8E93"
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
    color: "#000000",
    marginBottom: 4
  },
  subtitle: {
    fontSize: 16,
    color: "#8E8E93"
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
    backgroundColor: "#F2F2F7",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: "flex-start",
    marginBottom: 12
  },
  photoCountText: {
    fontSize: 13,
    color: "#3C3C43",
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
    color: "#000000",
    marginBottom: 2
  },
  rollModel: {
    fontSize: 16,
    color: "#8E8E93"
  },
  isoBadge: {
    backgroundColor: "#007AFF",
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
    color: "#8E8E93",
    flex: 1
  },
  detailValue: {
    fontSize: 14,
    color: "#000000",
    fontWeight: "500",
    flex: 2,
    textAlign: "right"
  },
  noteContainer: {
    backgroundColor: "#F2F2F7",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12
  },
  noteText: {
    fontSize: 14,
    color: "#3C3C43",
    lineHeight: 20
  },
  rollFooter: {
    borderTopWidth: 1,
    borderTopColor: "#E5E5EA",
    paddingTop: 8
  },
  createdDate: {
    fontSize: 12,
    color: "#8E8E93"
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
    color: "#000000",
    marginBottom: 12,
    textAlign: "center"
  },
  emptyDescription: {
    fontSize: 16,
    color: "#8E8E93",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 32
  },
  emptyButton: {
    minWidth: 200
  }
});
