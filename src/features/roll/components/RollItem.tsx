import React from "react";
import { useTranslation } from "react-i18next";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View
} from "react-native";
import { Button } from "../../../components/Button";
import { Card } from "../../../components/Card";
import {
  BORDER_RADIUS,
  FONT_SIZE,
  FONT_WEIGHT,
  SPACING,
  useTheme
} from "../../../core/theme";
import { formatDate } from "../../../utils/date";
import { useImportPhotos } from "../hooks/useImportPhotos";
import {
  getPhotoCountByRoll,
  getPhotoPreviewsByRoll
} from "../roll.repository";
import type { Roll } from "../roll.types";

interface RollItemProps {
  readonly roll: Roll;
  readonly onPress: (roll: Roll) => void;
  readonly onPhotosImported?: () => void;
}

export function RollItem({ roll, onPress, onPhotosImported }: RollItemProps) {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const { width } = useWindowDimensions();
  const MAX_IMAGE_PREVIEW = 4;
  const { importPhotos } = useImportPhotos();

  const photoCount = getPhotoCountByRoll(roll.id);
  const photosPreviews = getPhotoPreviewsByRoll(roll.id, MAX_IMAGE_PREVIEW);

  // Calculate photo size: always divide by 4 to keep consistent size
  const containerWidth = width - 32 - 32; // 32 for card margins, 32 for card padding (16 * 2)
  const spacing = 6; // 2px * 3 gaps between 4 photos
  const photoSize = (containerWidth - spacing) / MAX_IMAGE_PREVIEW;

  const handleImportPhoto = async () => {
    const importedCount = await importPhotos(roll.id);

    if (importedCount > 0) {
      onPhotosImported?.();
    }
  };

  return (
    <TouchableOpacity onPress={() => onPress(roll)} activeOpacity={0.7}>
      <Card style={styles.rollCard}>
        <View style={styles.rollHeader}>
          <Image
            source={{
              uri: "https://filmcamerastore.co.uk/cdn/shop/files/Fujifilm-200-35mm-Film-36-Exposures-Box-600x600.jpg?v=1752735850&width=1406"
            }}
            style={{ width: 60, height: 60 }}
          />
          <View style={styles.rollTitleContainer}>
            <Text
              style={[styles.rollName, { color: theme.colors.text }]}
              numberOfLines={1}
            >
              {roll.name}
            </Text>
            <Text
              style={[styles.location, { color: theme.colors.textSecondary }]}
              numberOfLines={1}
            >
              {roll.location}
            </Text>
            <Text
              style={[
                styles.createdDate,
                { color: theme.colors.textSecondary }
              ]}
            >
              {t("home.card.created", { date: formatDate(roll.createdAt) })}
            </Text>
          </View>
        </View>

        {photosPreviews.length > 0 && (
          <View style={[styles.photoPreviewContainer, { height: photoSize }]}>
            {photosPreviews.slice(0, MAX_IMAGE_PREVIEW).map((photo, index) => (
              <Image
                key={photo.id}
                source={{ uri: photo.imageUri }}
                style={[
                  { width: photoSize, height: photoSize },
                  styles.photoPreview,
                  index <
                    Math.min(photosPreviews.length, MAX_IMAGE_PREVIEW) - 1 &&
                    styles.photoPreviewSpacing
                ]}
                resizeMode="cover"
              />
            ))}
          </View>
        )}

        {photoCount === 0 ? (
          <Button
            title={t("home.card.importPhoto")}
            variant="outline"
            onPress={handleImportPhoto}
          />
        ) : (
          <Text
            style={[
              styles.photoCountText,
              { color: theme.colors.textTertiary }
            ]}
          >
            {t(`home.card.photo_${photoCount === 1 ? "one" : "other"}`, {
              count: photoCount
            })}
          </Text>
        )}
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  rollCard: {
    marginHorizontal: SPACING.LG,
    marginBottom: SPACING.LG
  },
  photoPreviewContainer: {
    flexDirection: "row",
    marginBottom: SPACING.MD,
    borderRadius: BORDER_RADIUS.SM,
    overflow: "hidden"
  },
  photoPreview: {
    backgroundColor: "#F2F2F7"
  },
  photoPreviewSpacing: {
    marginRight: 2
  },
  photoCountText: {
    fontSize: 13,
    fontWeight: FONT_WEIGHT.MEDIUM
  },
  rollHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: SPACING.MD,
    gap: SPACING.MD
  },
  rollTitleContainer: {
    flex: 1,
    marginRight: SPACING.MD
  },
  rollName: {
    fontSize: FONT_SIZE.XL,
    fontWeight: FONT_WEIGHT.BOLD,
    marginBottom: 2
  },
  location: {
    fontSize: 13,
    fontWeight: FONT_WEIGHT.REGULAR,
    flex: 2
  },
  createdDate: {
    fontSize: FONT_SIZE.SM
  }
});
