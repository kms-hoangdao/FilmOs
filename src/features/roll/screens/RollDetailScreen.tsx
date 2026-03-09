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
import {
  BORDER_RADIUS,
  BORDER_WIDTH,
  FONT_SIZE,
  FONT_WEIGHT,
  SPACING,
  useTheme
} from "../../../core/theme";
import { formatDate } from "../../../utils/date";
import { useImportPhotos } from "../hooks/useImportPhotos";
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
  const { importPhotos } = useImportPhotos();

  const {
    selectedRoll,
    isLoading,
    error,
    fetchRollById,
    removeRoll,
    photos,
    fetchPhotosByRoll,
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
  }, [id, fetchRollById, fetchPhotosByRoll, clearPhotos]);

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
    await importPhotos(id);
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

  if (error || !selectedRoll) {
    return (
      <ScreenContainer>
        <View style={styles.centerContainer}>
          <Text style={[styles.errorText, { color: theme.colors.error }]}>
            {error || t("rollDetail.notFound")}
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

          {/* Roll Properties */}
          <View style={styles.propertiesContainer}>
            {selectedRoll.location && (
              <View style={styles.propertyRow}>
                <Text
                  style={[
                    styles.propertyLabel,
                    { color: theme.colors.textSecondary }
                  ]}
                >
                  {t("rollDetail.location")}:
                </Text>
                <Text
                  style={[styles.propertyValue, { color: theme.colors.text }]}
                >
                  {selectedRoll.location}
                </Text>
              </View>
            )}
            {selectedRoll.aperture && (
              <View style={styles.propertyRow}>
                <Text
                  style={[
                    styles.propertyLabel,
                    { color: theme.colors.textSecondary }
                  ]}
                >
                  {t("rollDetail.aperture")}:
                </Text>
                <Text
                  style={[styles.propertyValue, { color: theme.colors.text }]}
                >
                  f/{selectedRoll.aperture}
                </Text>
              </View>
            )}
            {selectedRoll.shutterSpeed && (
              <View style={styles.propertyRow}>
                <Text
                  style={[
                    styles.propertyLabel,
                    { color: theme.colors.textSecondary }
                  ]}
                >
                  {t("rollDetail.shutterSpeed")}:
                </Text>
                <Text
                  style={[styles.propertyValue, { color: theme.colors.text }]}
                >
                  {selectedRoll.shutterSpeed}
                </Text>
              </View>
            )}
            <View style={styles.propertyRow}>
              <Text
                style={[
                  styles.propertyLabel,
                  { color: theme.colors.textSecondary }
                ]}
              >
                {t("rollDetail.photos")}:
              </Text>
              <Text
                style={[styles.propertyValue, { color: theme.colors.text }]}
              >
                {photos.length}
              </Text>
            </View>
            <View style={styles.propertyRow}>
              <Text
                style={[
                  styles.propertyLabel,
                  { color: theme.colors.textSecondary }
                ]}
              >
                {t("rollDetail.created")}:
              </Text>
              <Text
                style={[styles.propertyValue, { color: theme.colors.text }]}
              >
                {formatDate(selectedRoll.createdAt)}
              </Text>
            </View>
            {selectedRoll.note && (
              <View style={styles.propertyRow}>
                <Text
                  style={[
                    styles.propertyLabel,
                    { color: theme.colors.textSecondary }
                  ]}
                >
                  {t("rollDetail.note")}:
                </Text>
                <Text
                  style={[styles.propertyValue, { color: theme.colors.text }]}
                >
                  {selectedRoll.note}
                </Text>
              </View>
            )}
          </View>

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
    padding: SPACING.LG
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: SPACING.LG
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.LG,
    paddingVertical: SPACING.MD,
    borderBottomWidth: BORDER_WIDTH.DEFAULT
  },
  headerButton: {
    padding: SPACING.SM
  },
  headerButtonText: {
    fontSize: FONT_SIZE.LG,
    fontWeight: FONT_WEIGHT.SEMIBOLD
  },
  rollName: {
    fontSize: FONT_SIZE.XXL,
    fontWeight: FONT_WEIGHT.BOLD,
    marginBottom: SPACING.MD,
    marginTop: SPACING.SM
  },
  propertiesContainer: {
    marginBottom: SPACING.XL,
    gap: SPACING.SM
  },
  propertyRow: {
    flexDirection: "row",
    alignItems: "flex-start"
  },
  propertyLabel: {
    fontSize: FONT_SIZE.MD,
    fontWeight: FONT_WEIGHT.SEMIBOLD,
    marginRight: SPACING.SM,
    minWidth: 70
  },
  propertyValue: {
    fontSize: FONT_SIZE.MD,
    flex: 1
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
    borderRadius: BORDER_RADIUS.SM,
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
    width: SPACING.XL,
    height: SPACING.XL,
    borderRadius: SPACING.MD,
    backgroundColor: "rgba(255, 59, 48, 0.9)",
    alignItems: "center",
    justifyContent: "center"
  },
  photoDeleteText: {
    color: "#FFF",
    fontSize: FONT_SIZE.MD,
    fontWeight: FONT_WEIGHT.BOLD
  },
  emptyContainer: {
    borderRadius: BORDER_RADIUS.MD,
    padding: 32,
    alignItems: "center"
  },
  emptyText: {
    fontSize: FONT_SIZE.LG
  },
  errorText: {
    fontSize: FONT_SIZE.LG,
    marginBottom: SPACING.LG,
    textAlign: "center"
  }
});
