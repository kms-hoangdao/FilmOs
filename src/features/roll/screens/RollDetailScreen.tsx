import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect } from "react";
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
import { isPhotoDuplicate } from "../roll.repository";
import { useRollStore } from "../roll.store";

/**
 * RollDetailScreen
 * Displays details for a specific film roll and its photos
 */
export default function RollDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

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
      "Delete Roll",
      "Are you sure you want to delete this roll and all its photos?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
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
        "Permission Required",
        "Please grant permission to access your photo library to import photos."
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
          "No New Photos",
          `All ${duplicateCount} photo(s) were already in this roll.`
        );
      } else if (importedCount > 0 && duplicateCount > 0) {
        Alert.alert(
          "Import Complete",
          `${importedCount} photo(s) imported successfully!\n${duplicateCount} duplicate(s) skipped.`
        );
      } else if (importedCount > 0) {
        Alert.alert(
          "Success",
          `${importedCount} photo(s) imported successfully!`
        );
      }
    }
  };

  const handleDeletePhoto = (photoId: string) => {
    Alert.alert("Delete Photo", "Are you sure you want to delete this photo?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          removePhoto(photoId);
        }
      }
    ]);
  };

  if (isLoading) {
    return (
      <ScreenContainer>
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      </ScreenContainer>
    );
  }

  if (error) {
    return (
      <ScreenContainer>
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <Button title="Go Back" onPress={() => router.back()} />
        </View>
      </ScreenContainer>
    );
  }

  if (!selectedRoll) {
    return (
      <ScreenContainer>
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>Roll not found</Text>
          <Button title="Go Back" onPress={() => router.back()} />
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
            <Text style={styles.sectionTitle}>Roll Information</Text>
            <View style={styles.card}>
              <View style={styles.infoRow}>
                <Text style={styles.label}>Film Brand:</Text>
                <Text style={styles.value}>{selectedRoll.filmBrand}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.label}>Film Model:</Text>
                <Text style={styles.value}>{selectedRoll.filmModel}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.label}>ISO:</Text>
                <Text style={styles.value}>{selectedRoll.iso}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.label}>Total Exposures:</Text>
                <Text style={styles.value}>{selectedRoll.totalExposures}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.label}>Photos Imported:</Text>
                <Text style={styles.value}>
                  {photos.length} / {selectedRoll.totalExposures}
                </Text>
              </View>
            </View>
          </View>

          {/* Photos Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Photos ({photos.length})</Text>
              <Button
                title="Import Photos"
                onPress={handleImportPhoto}
                style={styles.importButton}
              />
            </View>
            {photos.length === 0 ? (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>
                  No photos yet. Tap "Import Photos" to add photos from your
                  gallery.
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
              title="Delete Roll"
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
    fontWeight: "600",
    color: "#000"
  },
  importButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: "#007AFF"
  },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#F2F2F7"
  },
  label: {
    fontSize: 16,
    color: "#8E8E93",
    fontWeight: "500"
  },
  value: {
    fontSize: 16,
    color: "#000",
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
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 32,
    alignItems: "center"
  },
  emptyText: {
    fontSize: 16,
    color: "#8E8E93"
  },
  errorText: {
    fontSize: 16,
    color: "#FF3B30",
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
