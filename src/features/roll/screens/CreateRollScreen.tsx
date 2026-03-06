import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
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
      newErrors.filmBrand = "Film brand is required";
    }

    if (!formData.filmModel.trim()) {
      newErrors.filmModel = "Film model is required";
    }

    if (!formData.iso || formData.iso < 1) {
      newErrors.iso = "ISO must be a positive number";
    }

    if (!formData.totalExposures || formData.totalExposures < 1) {
      newErrors.totalExposures = "Total exposures must be a positive number";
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
      Alert.alert("Success", "Film roll created successfully!", [
        {
          text: "OK",
          onPress: () => router.push({ pathname: `/roll/${newRoll.id}` } as any)
        }
      ]);
    } catch (err) {
      Alert.alert(
        "Error",
        err instanceof Error ? err.message : "Failed to create roll"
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
            <Text style={styles.title}>Create Film Roll</Text>
            <Text style={styles.subtitle}>
              Add a new film roll to your collection
            </Text>

            <View style={styles.form}>
              <Input
                label="Film Brand *"
                placeholder="e.g., Kodak, Fujifilm, Ilford"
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
                label="Film Model *"
                placeholder="e.g., Portra 400, Ektar 100"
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
                label="ISO *"
                placeholder="e.g., 100, 200, 400, 800"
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
                label="Total Exposures *"
                placeholder="e.g., 24, 36"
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
                label="Aperture"
                placeholder="e.g., f/2.8, f/5.6"
                value={formData.aperture}
                onChangeText={(text) => {
                  setFormData({ ...formData, aperture: text });
                }}
              />

              <Input
                label="Shutter Speed"
                placeholder="e.g., 1/125, 1/500"
                value={formData.shutterSpeed}
                onChangeText={(text) => {
                  setFormData({ ...formData, shutterSpeed: text });
                }}
              />

              <Input
                label="Location"
                placeholder="e.g., New York City"
                value={formData.location}
                onChangeText={(text) => {
                  setFormData({ ...formData, location: text });
                }}
              />

              <Input
                label="Date Loaded"
                placeholder="e.g., 2026-03-06 or March 6, 2026"
                value={formData.dateLoaded}
                onChangeText={(text) => {
                  setFormData({ ...formData, dateLoaded: text });
                }}
              />

              <Input
                label="Note"
                placeholder="Add any notes about this roll"
                value={formData.note}
                onChangeText={(text) => {
                  setFormData({ ...formData, note: text });
                }}
                multiline
                numberOfLines={3}
              />

              {!!error && (
                <View style={styles.errorContainer}>
                  <Text style={styles.errorText}>{error}</Text>
                </View>
              )}
            </View>

            <View style={styles.actions}>
              <Button
                title="Create Roll"
                onPress={handleSubmit}
                style={styles.submitButton}
              />
              <Button
                title="Cancel"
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
    color: "#000",
    marginBottom: 8
  },
  subtitle: {
    fontSize: 16,
    color: "#8E8E93",
    marginBottom: 24
  },
  form: {
    marginBottom: 24
  },
  errorContainer: {
    backgroundColor: "#FFEBEE",
    padding: 12,
    borderRadius: 8,
    marginTop: 8
  },
  errorText: {
    fontSize: 14,
    color: "#FF3B30",
    textAlign: "center"
  },
  actions: {
    marginBottom: 32
  },
  submitButton: {
    backgroundColor: "#007AFF",
    marginBottom: 12
  },
  cancelButton: {
    borderColor: "#8E8E93"
  }
});
