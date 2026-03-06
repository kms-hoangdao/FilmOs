import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Alert,
  Dimensions,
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

const { width } = Dimensions.get("window");
const COLUMN_GAP = 8;
const PHOTO_SIZE = (width - 32 - COLUMN_GAP * 2) / 3;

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
      {/* Custom Header */}
      <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.headerButton}
        >
          <Text
            style={[styles.headerButtonText, { color: theme.colors.primary }]}
          >
            ← {t("rollDetail.back")}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleImportPhoto}
          style={styles.headerButton}
        >
          <Text
            style={[styles.headerButtonText, { color: theme.colors.primary }]}
          >
            + {t("rollDetail.add")}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.container}>
          {/* Roll Name */}
          <Text style={[styles.rollName, { color: theme.colors.text }]}>
            {selectedRoll.name}
          </Text>

          {/* Photos Grid - 3 columns */}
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
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1
  },
  headerButton: {
    padding: 8
  },
  headerButtonText: {
    fontSize: 16,
    fontWeight: "600"
  },
  rollName: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 24,
    marginTop: 8
  },
  photoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: COLUMN_GAP
  },
  photoItem: {
    width: PHOTO_SIZE,
    height: PHOTO_SIZE,
    position: "relative",
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: "#F2F2F7",
    marginBottom: COLUMN_GAP
  },
  photoImage: {
    width: "100%",
    height: "100%"
  },
  photoDeleteButton: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "rgba(255, 59, 48, 0.9)",
    alignItems: "center",
    justifyContent: "center"
  },
  photoDeleteText: {
    color: "#FFF",
    fontSize: 14,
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
  }
});
