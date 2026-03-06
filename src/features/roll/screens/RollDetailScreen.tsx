import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { Button } from "../../../components/Button";
import { ScreenContainer } from "../../../components/ScreenContainer";
import { useTheme } from "../../../core/theme";
import { isPhotoDuplicate } from "../roll.repository";
import { useRollStore } from "../roll.store";

/**
 * RollDetailScreen
 * Displays details for a specific film roll and its photos
 */
export default function RollDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { theme } = useTheme();
  const { t } = useTranslation();

  const {
    selectedRoll,
    isLoading,
    error,
    fetchRollById,
    removeRoll,
    photos,
    fetchPhotosByRoll,
    addPhoto,
    removePhoto,
    clearPhotos
  } = useRollStore();

  useEffect(() => {
    if (id) {
      fetchRollById(id);
      fetchPhotosByRoll(id);
    }

    return () => {
      clearPhotos();
    };
  }, [id]);

  const handleDeleteRoll = () => {
    Alert.alert(
      t("rollDetail.alerts.deleteRoll.title"),
      t("rollDetail.alerts.deleteRoll.message"),
      [
        { text: t("rollDetail.alerts.deleteRoll.cancel"), style: "cancel" },
        {
          text: t("rollDetail.alerts.deleteRoll.delete"),
          style: "destructive",
          onPress: () => {
            if (id) {
              removeRoll(id);
              router.back();
            }
          }
        }
      ]
    );
  };

  const handleImportPhoto = async () => {
    if (!id) return;

    // Request permission to access media library
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert(
        t("rollDetail.alerts.permissionRequired.title"),
        t("rollDetail.alerts.permissionRequired.message")
      );
      return;
    }

    // Launch image picker with multiple selection
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsMultipleSelection: true,
      quality: 1
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      let importedCount = 0;
      let duplicateCount = 0;
      const addedInThisBatch = new Set<string>();

      // Check each photo for duplicates before adding
      for (const asset of result.assets) {
        // Use assetId as the unique identifier (more reliable than URI)
        const uniqueId = asset.assetId || asset.uri;

        // Check if photo already exists in the database OR was just added in this batch
        const isDuplicate =
          isPhotoDuplicate(id, asset.uri, asset.assetId) ||
          addedInThisBatch.has(uniqueId);

        if (isDuplicate) {
          duplicateCount++;
        } else {
          try {
            addPhoto(id, asset.uri, asset.assetId);
            addedInThisBatch.add(uniqueId);
            importedCount++;
          } catch (error) {
            // Handle error silently or log it
            console.error("Failed to add photo:", error);
          }
        }
      }

      // Show appropriate feedback
      if (importedCount === 0 && duplicateCount > 0) {
        Alert.alert(
          t("rollDetail.alerts.noNewPhotos.title"),
          t(
            `rollDetail.alerts.noNewPhotos.message_${duplicateCount === 1 ? "one" : "other"}`,
            { count: duplicateCount }
          )
        );
      } else if (importedCount > 0 && duplicateCount > 0) {
        Alert.alert(
          t("rollDetail.alerts.importComplete.title"),
          t("rollDetail.alerts.importComplete.message", {
            imported: importedCount,
            duplicates: duplicateCount
          })
        );
      } else if (importedCount > 0) {
        Alert.alert(
          t("rollDetail.alerts.importSuccess.title"),
          t(
            `rollDetail.alerts.importSuccess.message_${importedCount === 1 ? "one" : "other"}`,
            { count: importedCount }
          )
        );
      }
    }
  };

  const handleDeletePhoto = (photoId: string) => {
    Alert.alert(
      t("rollDetail.alerts.deletePhoto.title"),
      t("rollDetail.alerts.deletePhoto.message"),
      [
        { text: t("rollDetail.alerts.deletePhoto.cancel"), style: "cancel" },
        {
          text: t("rollDetail.alerts.deletePhoto.delete"),
          style: "destructive",
          onPress: () => {
            removePhoto(photoId);
          }
        }
      ]
    );
  };

  if (isLoading) {
    return (
      <ScreenContainer>
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
        </View>
      </ScreenContainer>
    );
  }

  if (error) {
    return (
      <ScreenContainer>
        <View style={styles.centerContainer}>
          <Text style={[styles.errorText, { color: theme.colors.error }]}>
            {error}
          </Text>
          <Button
            title={t("rollDetail.goBack")}
            onPress={() => router.back()}
          />
        </View>
      </ScreenContainer>
    );
  }

  if (!selectedRoll) {
    return (
      <ScreenContainer>
        <View style={styles.centerContainer}>
          <Text style={[styles.errorText, { color: theme.colors.error }]}>
            {t("rollDetail.notFound")}
          </Text>
          <Button
            title={t("rollDetail.goBack")}
            onPress={() => router.back()}
          />
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <ScrollView style={styles.scrollView}>
        <View style={styles.container}>
          {/* Roll Details */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              {t("rollDetail.sections.rollInfo")}
            </Text>
            <View
              style={[
                styles.card,
                {
                  backgroundColor: theme.colors.card,
                  shadowColor: theme.colors.shadow
                }
              ]}
            >
              <View
                style={[
                  styles.infoRow,
                  { borderBottomColor: theme.colors.border }
                ]}
              >
                <Text
                  style={[styles.label, { color: theme.colors.textSecondary }]}
                >
                  {t("rollDetail.info.filmBrand")}
                </Text>
                <Text style={[styles.value, { color: theme.colors.text }]}>
                  {selectedRoll.filmBrand}
                </Text>
              </View>
              <View
                style={[
                  styles.infoRow,
                  { borderBottomColor: theme.colors.border }
                ]}
              >
                <Text
                  style={[styles.label, { color: theme.colors.textSecondary }]}
                >
                  {t("rollDetail.info.filmModel")}
                </Text>
                <Text style={[styles.value, { color: theme.colors.text }]}>
                  {selectedRoll.filmModel}
                </Text>
              </View>
              <View
                style={[
                  styles.infoRow,
                  { borderBottomColor: theme.colors.border }
                ]}
              >
                <Text
                  style={[styles.label, { color: theme.colors.textSecondary }]}
                >
                  {t("rollDetail.info.iso")}
                </Text>
                <Text style={[styles.value, { color: theme.colors.text }]}>
                  {selectedRoll.iso}
                </Text>
              </View>
              <View
                style={[
                  styles.infoRow,
                  { borderBottomColor: theme.colors.border }
                ]}
              >
                <Text
                  style={[styles.label, { color: theme.colors.textSecondary }]}
                >
                  {t("rollDetail.info.totalExposures")}
                </Text>
                <Text style={[styles.value, { color: theme.colors.text }]}>
                  {selectedRoll.totalExposures}
                </Text>
              </View>
              <View
                style={[
                  styles.infoRow,
                  { borderBottomColor: theme.colors.border }
                ]}
              >
                <Text
                  style={[styles.label, { color: theme.colors.textSecondary }]}
                >
                  {t("rollDetail.info.photosImported")}
                </Text>
                <Text style={[styles.value, { color: theme.colors.text }]}>
                  {photos.length} / {selectedRoll.totalExposures}
                </Text>
              </View>
            </View>
          </View>

          {/* Photos Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                {t("rollDetail.sections.photos", { count: photos.length })}
              </Text>
              <Button
                title={t("rollDetail.photos.importButton")}
                onPress={handleImportPhoto}
                style={styles.importButton}
              />
            </View>
            {photos.length === 0 ? (
              <View
                style={[
                  styles.emptyContainer,
                  { backgroundColor: theme.colors.card }
                ]}
              >
                <Text
                  style={[
                    styles.emptyText,
                    { color: theme.colors.textSecondary }
                  ]}
                >
                  {t("rollDetail.photos.empty")}
                </Text>
              </View>
            ) : (
              <View style={styles.photoGrid}>
                {photos.map((photo) => (
                  <View key={photo.id} style={styles.photoItem}>
                    <Image
                      source={{ uri: photo.imageUri }}
                      style={styles.photoImage}
                      resizeMode="cover"
                    />
                    <TouchableOpacity
                      onPress={() => handleDeletePhoto(photo.id)}
                      style={styles.photoDeleteButton}
                    >
                      <Text style={styles.photoDeleteText}>✕</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}
          </View>

          {/* Actions */}
          <View style={styles.actionsSection}>
            <Button
              title={t("rollDetail.photos.deleteButton")}
              onPress={handleDeleteRoll}
              style={[styles.actionButton, styles.deleteRollButton]}
            />
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1
  },
  container: {
    padding: 16
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16
  },
  section: {
    marginBottom: 24
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600"
  },
  importButton: {
    paddingVertical: 8,
    paddingHorizontal: 16
  },
  card: {
    borderRadius: 12,
    padding: 16,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1
  },
  label: {
    fontSize: 16,
    fontWeight: "500"
  },
  value: {
    fontSize: 16,
    fontWeight: "600"
  },
  photoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12
  },
  photoItem: {
    width: "48%",
    aspectRatio: 1,
    position: "relative",
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#F2F2F7"
  },
  photoImage: {
    width: "100%",
    height: "100%"
  },
  photoDeleteButton: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(255, 59, 48, 0.9)",
    alignItems: "center",
    justifyContent: "center"
  },
  photoDeleteText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "700"
  },
  emptyContainer: {
    borderRadius: 12,
    padding: 32,
    alignItems: "center"
  },
  emptyText: {
    fontSize: 16
  },
  errorText: {
    fontSize: 16,
    marginBottom: 16,
    textAlign: "center"
  },
  actionsSection: {
    marginTop: 8,
    marginBottom: 32
  },
  actionButton: {
    marginBottom: 12
  },
  deleteRollButton: {
    backgroundColor: "#FF3B30"
  }
});
