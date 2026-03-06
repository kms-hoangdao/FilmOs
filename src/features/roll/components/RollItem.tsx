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
import { Card } from "../../../components/Card";
import { useTheme } from "../../../core/theme";
import { formatDate } from "../../../utils/date";
import {
  getPhotoCountByRoll,
  getPhotoPreviewsByRoll
} from "../roll.repository";
import type { Roll } from "../roll.types";

interface RollItemProps {
  roll: Roll;
  onPress: (roll: Roll) => void;
}

export function RollItem({ roll, onPress }: RollItemProps) {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const { width } = useWindowDimensions();
  const MAX_IMAGE_PREVIEW = 4;

  const photoCount = getPhotoCountByRoll(roll.id);
  const photosPreviews = getPhotoPreviewsByRoll(roll.id, MAX_IMAGE_PREVIEW);

  // Calculate photo size: always divide by 4 to keep consistent size
  const containerWidth = width - 32 - 32; // 32 for card margins, 32 for card padding (16 * 2)
  const spacing = 6; // 2px * 3 gaps between 4 photos
  const photoSize = (containerWidth - spacing) / MAX_IMAGE_PREVIEW;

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

        {photoCount > 0 && (
          <View>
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
          </View>
        )}
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  rollCard: {
    marginHorizontal: 16,
    marginBottom: 16
  },
  photoPreviewContainer: {
    flexDirection: "row",
    marginBottom: 12,
    borderRadius: 8,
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
    fontWeight: "500"
  },
  rollHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
    gap: 12
  },
  rollTitleContainer: {
    flex: 1,
    marginRight: 12
  },
  rollName: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 2
  },
  location: {
    fontSize: 13,
    fontWeight: "400",
    flex: 2
  },
  createdDate: {
    fontSize: 12
  }
});
