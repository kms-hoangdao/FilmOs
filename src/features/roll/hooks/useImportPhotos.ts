import * as ImagePicker from "expo-image-picker";
import { useTranslation } from "react-i18next";
import { Alert } from "react-native";
import { isPhotoDuplicate } from "../roll.repository";
import { useRollStore } from "../roll.store";

interface UseImportPhotosResult {
  importPhotos: (rollId: string) => Promise<number>;
}

interface ImportResult {
  importedCount: number;
  duplicateCount: number;
}

export function useImportPhotos(): UseImportPhotosResult {
  const { t } = useTranslation();
  const { addPhoto } = useRollStore();

  const showFeedbackAlert = (importedCount: number, duplicateCount: number) => {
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
  };

  const processAssets = (
    rollId: string,
    assets: ImagePicker.ImagePickerAsset[]
  ): ImportResult => {
    let importedCount = 0;
    let duplicateCount = 0;
    const addedInThisBatch = new Set<string>();

    for (const asset of assets) {
      const uniqueId = asset.assetId || asset.uri;
      const isDuplicate =
        isPhotoDuplicate(rollId, asset.uri, asset.assetId) ||
        addedInThisBatch.has(uniqueId);

      if (isDuplicate) {
        duplicateCount++;
      } else {
        try {
          addPhoto(rollId, asset.uri, asset.assetId);
          addedInThisBatch.add(uniqueId);
          importedCount++;
        } catch (error) {
          console.error("Failed to add photo:", error);
        }
      }
    }

    return { importedCount, duplicateCount };
  };

  const importPhotos = async (rollId: string): Promise<number> => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert(
        t("rollDetail.alerts.permissionRequired.title"),
        t("rollDetail.alerts.permissionRequired.message")
      );
      return 0;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsMultipleSelection: true,
      quality: 1
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      const { importedCount, duplicateCount } = processAssets(
        rollId,
        result.assets
      );

      showFeedbackAlert(importedCount, duplicateCount);
      return importedCount;
    }

    return 0;
  };

  return {
    importPhotos
  };
}
