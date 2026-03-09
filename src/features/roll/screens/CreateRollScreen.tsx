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
import { Card } from "../../../components/Card";
import { DatePicker } from "../../../components/DatePicker";
import { Dropdown } from "../../../components/Dropdown";
import { Input } from "../../../components/Input";
import { MapPicker } from "../../../components/MapPicker";
import { ScreenContainer } from "../../../components/ScreenContainer";
import {
  BORDER_RADIUS,
  BORDER_WIDTH,
  FONT_SIZE,
  FONT_WEIGHT,
  SPACING,
  useTheme
} from "../../../core/theme";
import { getCurrentLocationAddress } from "../../../utils/location";
import { useRollStore } from "../roll.store";
import type { CreateRollInput } from "../roll.types";

/**
 * CreateRollScreen
 * Form to create a new film roll
 */
const ISO_OPTIONS = [
  { label: "25", value: 25 },
  { label: "50", value: 50 },
  { label: "64", value: 64 },
  { label: "100", value: 100 },
  { label: "125", value: 125 },
  { label: "160", value: 160 },
  { label: "200", value: 200 },
  { label: "250", value: 250 },
  { label: "320", value: 320 },
  { label: "400", value: 400 },
  { label: "500", value: 500 },
  { label: "800", value: 800 },
  { label: "1600", value: 1600 },
  { label: "3200", value: 3200 }
];

const APERTURE_OPTIONS = [
  { label: "f/1", value: 1 },
  { label: "f/1.1", value: 1.1 },
  { label: "f/1.2", value: 1.2 },
  { label: "f/1.4", value: 1.4 },
  { label: "f/1.6", value: 1.6 },
  { label: "f/1.8", value: 1.8 },
  { label: "f/2", value: 2 },
  { label: "f/2.2", value: 2.2 },
  { label: "f/2.5", value: 2.5 },
  { label: "f/2.8", value: 2.8 },
  { label: "f/3.2", value: 3.2 },
  { label: "f/3.5", value: 3.5 },
  { label: "f/4", value: 4 },
  { label: "f/4.5", value: 4.5 },
  { label: "f/5", value: 5 },
  { label: "f/5.6", value: 5.6 },
  { label: "f/6.3", value: 6.3 },
  { label: "f/7.1", value: 7.1 },
  { label: "f/8", value: 8 },
  { label: "f/9", value: 9 },
  { label: "f/10", value: 10 },
  { label: "f/11", value: 11 },
  { label: "f/13", value: 13 },
  { label: "f/14", value: 14 },
  { label: "f/16", value: 16 },
  { label: "f/18", value: 18 },
  { label: "f/20", value: 20 },
  { label: "f/22", value: 22 }
];

export default function CreateRollScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { addRoll, error } = useRollStore();
  const { theme } = useTheme();
  const { t } = useTranslation();
  const styles = createStyles(theme);

  const [formData, setFormData] = useState<CreateRollInput>({
    name: "",
    iso: 400,
    aperture: undefined,
    shutterSpeed: "",
    location: "",
    shottingTime: new Date().toISOString().split("T")[0],
    note: ""
  });

  const [isLoadingLocation, setIsLoadingLocation] = useState(false);

  // Get current location on mount
  useEffect(() => {
    const fetchLocation = async () => {
      setIsLoadingLocation(true);
      const locationString = await getCurrentLocationAddress();

      if (locationString) {
        setFormData((prev) => ({ ...prev, location: locationString }));
      }

      setIsLoadingLocation(false);
    };

    fetchLocation();
  }, []);

  // Auto-fill form when params are provided
  useEffect(() => {
    if (params.name || params.iso) {
      setFormData({
        name: (params.name as string) || "",
        iso: params.iso ? Number.parseInt(params.iso as string) : 400,
        aperture: undefined,
        shutterSpeed: "",
        location: "",
        shottingTime: new Date().toISOString().split("T")[0],
        note: ""
      });
    }
  }, [params.name, params.iso]);

  const [errors, setErrors] = useState<{
    name?: string;
    iso?: string;
  }>({});

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};

    if (!formData.name.trim()) {
      newErrors.name = t("createRoll.form.name.error");
    }

    if (!formData.iso || formData.iso < 1) {
      newErrors.iso = t("createRoll.form.iso.error");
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
              router.replace({ pathname: `/roll/${newRoll.id}` } as any)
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

  return (
    <ScreenContainer showBackButton title={t("createRoll.title")}>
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
              <View style={styles.section}>
                <Card>
                  <View style={styles.infoRow}>
                    <Text style={styles.label}>
                      {t("createRoll.form.name.label")}
                    </Text>
                    <Text style={styles.value}>{formData.name}</Text>
                  </View>
                  <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
                    <Text style={styles.label}>
                      {t("createRoll.form.iso.label")}
                    </Text>
                    <Dropdown
                      placeholder={t("createRoll.form.iso.placeholder")}
                      value={formData.iso}
                      onChange={(value) => {
                        setFormData({ ...formData, iso: value as number });
                        if (errors.iso) {
                          setErrors({ ...errors, iso: undefined });
                        }
                      }}
                      options={ISO_OPTIONS}
                      error={errors.iso}
                      style={styles.compactInput}
                    />
                  </View>
                </Card>
              </View>

              <Card>
                <View style={styles.infoRow}>
                  <Text style={styles.label}>
                    {t("createRoll.form.aperture.label")}
                  </Text>
                  <Dropdown
                    value={formData.aperture ?? ""}
                    onChange={(value) => {
                      setFormData({ ...formData, aperture: value as number });
                    }}
                    options={APERTURE_OPTIONS}
                    style={styles.compactInput}
                  />
                </View>

                <View style={styles.infoRow}>
                  <Text style={styles.label}>
                    {t("createRoll.form.shutterSpeed.label")}
                  </Text>
                  <Input
                    placeholder={t("createRoll.form.shutterSpeed.placeholder")}
                    value={formData.shutterSpeed}
                    onChangeText={(text) => {
                      setFormData({ ...formData, shutterSpeed: text });
                    }}
                    style={styles.compactInput}
                  />
                </View>

                <View style={styles.infoRow}>
                  <Text style={styles.label}>
                    {t("createRoll.form.shottingTime.label")}
                  </Text>
                  <DatePicker
                    value={formData.shottingTime || ""}
                    onChange={(date) => {
                      setFormData({ ...formData, shottingTime: date });
                    }}
                    style={styles.compactInput}
                  />
                </View>

                <MapPicker
                  label={t("createRoll.form.location.label")}
                  placeholder={t("createRoll.form.location.placeholder")}
                  value={formData.location}
                  onLocationSelect={(location) => {
                    setFormData({ ...formData, location: location.address });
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
              </Card>

              {!!error && (
                <View
                  style={[
                    styles.errorContainer,
                    { backgroundColor: theme.colors.surface }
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

            <Button
              title={t("createRoll.buttons.create")}
              onPress={handleSubmit}
              style={styles.submitButton}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const createStyles = (theme: ReturnType<typeof useTheme>["theme"]) =>
  StyleSheet.create({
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
      padding: SPACING.LG
    },
    title: {
      fontSize: FONT_SIZE.XXL,
      fontWeight: FONT_WEIGHT.BOLD,
      marginBottom: SPACING.SM
    },
    subtitle: {
      fontSize: FONT_SIZE.LG,
      marginBottom: SPACING.XL
    },
    form: {
      marginBottom: SPACING.XL
    },
    section: {
      marginBottom: SPACING.XL
    },
    sectionTitle: {
      fontSize: FONT_SIZE.XL,
      fontWeight: FONT_WEIGHT.SEMIBOLD,
      marginBottom: SPACING.MD
    },
    infoRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingVertical: SPACING.SM,
      borderBottomWidth: BORDER_WIDTH.DEFAULT,
      borderBottomColor: theme.colors.borderLight
    },
    label: {
      fontSize: FONT_SIZE.MD,
      color: theme.colors.textSecondary,
      fontWeight: FONT_WEIGHT.MEDIUM,
      flex: 1
    },
    value: {
      fontSize: FONT_SIZE.MD,
      color: theme.colors.text,
      fontWeight: FONT_WEIGHT.SEMIBOLD
    },
    compactInput: {
      flex: 1,
      marginBottom: 0
    },
    errorContainer: {
      padding: SPACING.MD,
      borderRadius: BORDER_RADIUS.SM,
      marginTop: SPACING.SM
    },
    errorText: {
      fontSize: FONT_SIZE.MD,
      textAlign: "center"
    },
    submitButton: {
      marginBottom: SPACING.XXL
    }
  });
