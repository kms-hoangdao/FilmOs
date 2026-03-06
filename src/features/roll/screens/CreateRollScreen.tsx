import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";
import { Button } from "../../../components/Button";
import { Input } from "../../../components/Input";
import { ScreenContainer } from "../../../components/ScreenContainer";
import { useTheme } from "../../../core/theme";
import { useRollStore } from "../roll.store";
import type { CreateRollInput } from "../roll.types";

/**
 * CreateRollScreen
 * Form to create a new film roll
 */
export default function CreateRollScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { addRoll, error } = useRollStore();
  const { theme } = useTheme();
  const { t } = useTranslation();

  const [formData, setFormData] = useState<CreateRollInput>({
    filmBrand: "",
    filmModel: "",
    iso: 400,
    totalExposures: 36,
    aperture: "",
    shutterSpeed: "",
    location: "",
    dateLoaded: "",
    note: ""
  });

  // Auto-fill form when params are provided
  useEffect(() => {
    if (params.filmBrand || params.filmModel || params.iso) {
      setFormData({
        filmBrand: (params.filmBrand as string) || "",
        filmModel: (params.filmModel as string) || "",
        iso: params.iso ? Number.parseInt(params.iso as string) : 400,
        totalExposures: params.totalExposures
          ? Number.parseInt(params.totalExposures as string)
          : 36,
        aperture: "",
        shutterSpeed: "",
        location: "",
        dateLoaded: "",
        note: ""
      });
    }
  }, [params.filmBrand, params.filmModel, params.iso, params.totalExposures]);

  const [errors, setErrors] = useState<{
    filmBrand?: string;
    filmModel?: string;
    iso?: string;
    totalExposures?: string;
  }>({});

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};

    if (!formData.filmBrand.trim()) {
      newErrors.filmBrand = t("createRoll.form.filmBrand.error");
    }

    if (!formData.filmModel.trim()) {
      newErrors.filmModel = t("createRoll.form.filmModel.error");
    }

    if (!formData.iso || formData.iso < 1) {
      newErrors.iso = t("createRoll.form.iso.error");
    }

    if (!formData.totalExposures || formData.totalExposures < 1) {
      newErrors.totalExposures = t("createRoll.form.totalExposures.error");
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      return;
    }

    try {
      const newRoll = addRoll(formData);
      Alert.alert(
        t("createRoll.alerts.success.title"),
        t("createRoll.alerts.success.message"),
        [
          {
            text: t("common.buttons.ok"),
            onPress: () =>
              router.push({ pathname: `/roll/${newRoll.id}` } as any)
          }
        ]
      );
    } catch (err) {
      Alert.alert(
        t("createRoll.alerts.error.title"),
        err instanceof Error
          ? err.message
          : t("createRoll.alerts.error.message")
      );
    }
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <ScreenContainer>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 0}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.content}>
            <Text style={[styles.title, { color: theme.colors.text }]}>
              {t("createRoll.title")}
            </Text>
            <Text
              style={[styles.subtitle, { color: theme.colors.textSecondary }]}
            >
              {t("createRoll.subtitle")}
            </Text>

            <View style={styles.form}>
              <Input
                label={t("createRoll.form.filmBrand.label")}
                placeholder={t("createRoll.form.filmBrand.placeholder")}
                value={formData.filmBrand}
                onChangeText={(text) => {
                  setFormData({ ...formData, filmBrand: text });
                  if (errors.filmBrand) {
                    setErrors({ ...errors, filmBrand: undefined });
                  }
                }}
                error={errors.filmBrand}
              />

              <Input
                label={t("createRoll.form.filmModel.label")}
                placeholder={t("createRoll.form.filmModel.placeholder")}
                value={formData.filmModel}
                onChangeText={(text) => {
                  setFormData({ ...formData, filmModel: text });
                  if (errors.filmModel) {
                    setErrors({ ...errors, filmModel: undefined });
                  }
                }}
                error={errors.filmModel}
              />

              <Input
                label={t("createRoll.form.iso.label")}
                placeholder={t("createRoll.form.iso.placeholder")}
                value={formData.iso.toString()}
                onChangeText={(text) => {
                  const iso = Number.parseInt(text) || 0;
                  setFormData({ ...formData, iso });
                  if (errors.iso) {
                    setErrors({ ...errors, iso: undefined });
                  }
                }}
                keyboardType="number-pad"
                error={errors.iso}
              />

              <Input
                label={t("createRoll.form.totalExposures.label")}
                placeholder={t("createRoll.form.totalExposures.placeholder")}
                value={formData.totalExposures.toString()}
                onChangeText={(text) => {
                  const totalExposures = Number.parseInt(text) || 0;
                  setFormData({ ...formData, totalExposures });
                  if (errors.totalExposures) {
                    setErrors({ ...errors, totalExposures: undefined });
                  }
                }}
                keyboardType="number-pad"
                error={errors.totalExposures}
              />

              <Input
                label={t("createRoll.form.aperture.label")}
                placeholder={t("createRoll.form.aperture.placeholder")}
                value={formData.aperture}
                onChangeText={(text) => {
                  setFormData({ ...formData, aperture: text });
                }}
              />

              <Input
                label={t("createRoll.form.shutterSpeed.label")}
                placeholder={t("createRoll.form.shutterSpeed.placeholder")}
                value={formData.shutterSpeed}
                onChangeText={(text) => {
                  setFormData({ ...formData, shutterSpeed: text });
                }}
              />

              <Input
                label={t("createRoll.form.location.label")}
                placeholder={t("createRoll.form.location.placeholder")}
                value={formData.location}
                onChangeText={(text) => {
                  setFormData({ ...formData, location: text });
                }}
              />

              <Input
                label={t("createRoll.form.dateLoaded.label")}
                placeholder={t("createRoll.form.dateLoaded.placeholder")}
                value={formData.dateLoaded}
                onChangeText={(text) => {
                  setFormData({ ...formData, dateLoaded: text });
                }}
              />

              <Input
                label={t("createRoll.form.note.label")}
                placeholder={t("createRoll.form.note.placeholder")}
                value={formData.note}
                onChangeText={(text) => {
                  setFormData({ ...formData, note: text });
                }}
                multiline
                numberOfLines={3}
              />

              {!!error && (
                <View
                  style={[
                    styles.errorContainer,
                    { backgroundColor: theme.colors.errorBackground }
                  ]}
                >
                  <Text
                    style={[styles.errorText, { color: theme.colors.error }]}
                  >
                    {error}
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.actions}>
              <Button
                title={t("createRoll.buttons.create")}
                onPress={handleSubmit}
                style={styles.submitButton}
              />
              <Button
                title={t("createRoll.buttons.cancel")}
                onPress={handleCancel}
                variant="outline"
                style={styles.cancelButton}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  scrollView: {
    flex: 1
  },
  scrollContent: {
    flexGrow: 1
  },
  content: {
    padding: 16
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 8
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 24
  },
  form: {
    marginBottom: 24
  },
  errorContainer: {
    padding: 12,
    borderRadius: 8,
    marginTop: 8
  },
  errorText: {
    fontSize: 14,
    textAlign: "center"
  },
  actions: {
    marginBottom: 32
  },
  submitButton: {
    marginBottom: 12
  },
  cancelButton: {}
});
