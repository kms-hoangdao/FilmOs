import React from "react";
import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { useTranslation } from "react-i18next";
import { ScreenContainer } from "../../../components/ScreenContainer";
import { useTheme } from "../../../core/theme";
import { ThemeMode } from "../../../core/theme/theme.types";
import { saveLanguagePreference } from "../../../core/i18n/language.storage";

const SPACING = {
  XS: 4,
  SM: 8,
  MD: 12,
  LG: 16,
  XL: 24,
} as const;

const FONT_SIZE = {
  SM: 12,
  MD: 14,
  LG: 16,
  XL: 20,
} as const;

const FONT_WEIGHT = {
  MEDIUM: "500",
  SEMIBOLD: "600",
} as const;

const BORDER_RADIUS = {
  SM: 8,
  MD: 12,
} as const;

const SHADOW = {
  OFFSET_WIDTH: 0,
  OFFSET_HEIGHT: 2,
  OPACITY_LIGHT: 0.1,
  OPACITY_DARK: 0.3,
  RADIUS: 4,
  ELEVATION: 3,
} as const;

const BORDER_WIDTH = {
  DEFAULT: 1,
  THICK: 2,
} as const;

const COLOR_SWATCH = {
  WIDTH: 40,
  HEIGHT: 24,
} as const;

const LANGUAGE_CODE = {
  ENGLISH: "en",
  VIETNAMESE: "vi",
} as const;

const LANGUAGE_DISPLAY = {
  [LANGUAGE_CODE.ENGLISH]: "English",
  [LANGUAGE_CODE.VIETNAMESE]: "Tiếng Việt",
} as const;

/**
 * SettingsScreen
 * App settings and configuration
 */
export default function SettingsScreen() {
  const { theme, themeMode, setThemeMode, isDark } = useTheme();
  const { t, i18n } = useTranslation();

  const handleThemeModeChange = (mode: ThemeMode) => {
    setThemeMode(mode);
  };

  const handleLanguageChange = async (lang: string) => {
    await i18n.changeLanguage(lang);
    await saveLanguagePreference(lang);
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: SPACING.LG
    },
    section: {
      marginBottom: SPACING.XL
    },
    sectionTitle: {
      fontSize: FONT_SIZE.XL,
      fontWeight: FONT_WEIGHT.SEMIBOLD,
      marginBottom: SPACING.MD,
      color: theme.colors.text
    },
    card: {
      backgroundColor: theme.colors.card,
      borderRadius: BORDER_RADIUS.MD,
      padding: SPACING.LG,
      shadowColor: theme.colors.shadow,
      shadowOffset: { width: SHADOW.OFFSET_WIDTH, height: SHADOW.OFFSET_HEIGHT },
      shadowOpacity: isDark ? SHADOW.OPACITY_DARK : SHADOW.OPACITY_LIGHT,
      shadowRadius: SHADOW.RADIUS,
      elevation: SHADOW.ELEVATION
    },
    infoRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      paddingVertical: SPACING.MD,
      borderBottomWidth: BORDER_WIDTH.DEFAULT,
      borderBottomColor: theme.colors.borderLight
    },
    label: {
      fontSize: FONT_SIZE.LG,
      color: theme.colors.textSecondary,
      fontWeight: FONT_WEIGHT.MEDIUM
    },
    value: {
      fontSize: FONT_SIZE.LG,
      color: theme.colors.text,
      fontWeight: FONT_WEIGHT.SEMIBOLD
    },
    comingSoon: {
      fontSize: FONT_SIZE.MD,
      color: theme.colors.textSecondary,
      textAlign: "center",
      paddingVertical: SPACING.MD
    },
    devDescription: {
      fontSize: FONT_SIZE.MD,
      color: theme.colors.textSecondary,
      marginBottom: SPACING.MD,
      lineHeight: SPACING.LG + SPACING.XS
    },
    seedButton: {
      marginTop: SPACING.SM
    },
    pickerRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingVertical: SPACING.MD
    },
    optionButton: {
      paddingHorizontal: SPACING.LG,
      paddingVertical: SPACING.SM,
      borderRadius: BORDER_RADIUS.SM,
      borderWidth: BORDER_WIDTH.THICK,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surface,
      marginHorizontal: SPACING.XS,
      flex: 1,
      alignItems: "center"
    },
    optionButtonActive: {
      backgroundColor: theme.colors.primary,
      borderColor: theme.colors.primary
    },
    optionText: {
      fontSize: FONT_SIZE.MD,
      color: theme.colors.text,
      fontWeight: FONT_WEIGHT.MEDIUM
    },
    optionTextActive: {
      color: "#FFFFFF",
      fontWeight: FONT_WEIGHT.SEMIBOLD
    },
    optionsContainer: {
      flexDirection: "row",
      marginTop: SPACING.SM
    },
    themePreview: {
      marginTop: SPACING.MD,
      padding: SPACING.LG,
      borderRadius: BORDER_RADIUS.SM,
      backgroundColor: theme.colors.surface,
      borderWidth: BORDER_WIDTH.DEFAULT,
      borderColor: theme.colors.border
    },
    previewTitle: {
      fontSize: FONT_SIZE.MD,
      fontWeight: FONT_WEIGHT.SEMIBOLD,
      color: theme.colors.text,
      marginBottom: SPACING.MD
    },
    colorRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: SPACING.SM
    },
    colorLabel: {
      fontSize: FONT_SIZE.SM,
      color: theme.colors.textSecondary
    },
    colorSwatch: {
      width: COLOR_SWATCH.WIDTH,
      height: COLOR_SWATCH.HEIGHT,
      borderRadius: SPACING.XS,
      borderWidth: BORDER_WIDTH.DEFAULT,
      borderColor: theme.colors.border
    }
  });

  return (
    <ScreenContainer>
      <ScrollView style={styles.container}>
        {/* Appearance Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t("settings.sections.appearance.title")}</Text>
          <View style={styles.card}>
            <View style={styles.infoRow} style={{ borderBottomWidth: 0 }}>
              <Text style={styles.label}>{t("settings.sections.appearance.theme")}</Text>
            </View>
            <View style={styles.optionsContainer}>
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  themeMode === ThemeMode.LIGHT && styles.optionButtonActive
                ]}
                onPress={() => handleThemeModeChange(ThemeMode.LIGHT)}
              >
                <Text
                  style={[
                    styles.optionText,
                    themeMode === ThemeMode.LIGHT && styles.optionTextActive
                  ]}
                >
                  {t("settings.sections.appearance.themeOptions.light")}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  themeMode === ThemeMode.DARK && styles.optionButtonActive
                ]}
                onPress={() => handleThemeModeChange(ThemeMode.DARK)}
              >
                <Text
                  style={[
                    styles.optionText,
                    themeMode === ThemeMode.DARK && styles.optionTextActive
                  ]}
                >
                  {t("settings.sections.appearance.themeOptions.dark")}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  themeMode === ThemeMode.AUTO && styles.optionButtonActive
                ]}
                onPress={() => handleThemeModeChange(ThemeMode.AUTO)}
              >
                <Text
                  style={[
                    styles.optionText,
                    themeMode === ThemeMode.AUTO && styles.optionTextActive
                  ]}
                >
                  {t("settings.sections.appearance.themeOptions.auto")}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Theme Preview */}
            <View style={styles.themePreview}>
              <Text style={styles.previewTitle}>Theme Colors</Text>
              <View style={styles.colorRow}>
                <Text style={styles.colorLabel}>Primary</Text>
                <View style={[styles.colorSwatch, { backgroundColor: theme.colors.primary }]} />
              </View>
              <View style={styles.colorRow}>
                <Text style={styles.colorLabel}>Background</Text>
                <View style={[styles.colorSwatch, { backgroundColor: theme.colors.background }]} />
              </View>
              <View style={styles.colorRow}>
                <Text style={styles.colorLabel}>Card</Text>
                <View style={[styles.colorSwatch, { backgroundColor: theme.colors.card }]} />
              </View>
              <View style={styles.colorRow}>
                <Text style={styles.colorLabel}>Text</Text>
                <View style={[styles.colorSwatch, { backgroundColor: theme.colors.text }]} />
              </View>
            </View>
          </View>
        </View>

        {/* Language Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t("settings.sections.language.title")}</Text>
          <View style={styles.card}>
            <View style={styles.infoRow} style={{ borderBottomWidth: 0 }}>
              <Text style={styles.label}>{t("settings.sections.language.current")}</Text>
            </View>
            <View style={styles.optionsContainer}>
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  i18n.language === LANGUAGE_CODE.ENGLISH && styles.optionButtonActive
                ]}
                onPress={() => handleLanguageChange(LANGUAGE_CODE.ENGLISH)}
              >
                <Text
                  style={[
                    styles.optionText,
                    i18n.language === LANGUAGE_CODE.ENGLISH && styles.optionTextActive
                  ]}
                >
                  {LANGUAGE_DISPLAY[LANGUAGE_CODE.ENGLISH]}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  i18n.language === LANGUAGE_CODE.VIETNAMESE && styles.optionButtonActive
                ]}
                onPress={() => handleLanguageChange(LANGUAGE_CODE.VIETNAMESE)}
              >
                <Text
                  style={[
                    styles.optionText,
                    i18n.language === LANGUAGE_CODE.VIETNAMESE && styles.optionTextActive
                  ]}
                >
                  {LANGUAGE_DISPLAY[LANGUAGE_CODE.VIETNAMESE]}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t("settings.sections.about.title")}</Text>
          <View style={styles.card}>
            <View style={styles.infoRow}>
              <Text style={styles.label}>{t("settings.sections.about.appName")}</Text>
              <Text style={styles.value}>FilmOS</Text>
            </View>
            <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
              <Text style={styles.label}>{t("settings.sections.about.version")}</Text>
              <Text style={styles.value}>1.0.0</Text>
            </View>
          </View>
        </View>

        {/* Data Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t("settings.sections.data.title")}</Text>
          <View style={styles.card}>
            <Text style={styles.comingSoon}>
              {t("settings.sections.data.comingSoon")}
            </Text>
          </View>
        </View>

        {/* Development Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t("settings.sections.development.title")}</Text>
          <View style={styles.card}>
            <Text style={styles.devDescription}>
              {t("settings.sections.development.description")}
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

  const handleThemeModeChange = (mode: ThemeMode) => {
    setThemeMode(mode);
  };

  const handleLanguageChange = async (lang: string) => {
    await i18n.changeLanguage(lang);
    await saveLanguagePreference(lang);
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 16
    },
    section: {
      marginBottom: 24
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: "600",
      marginBottom: 12,
      color: theme.colors.text
    },
    card: {
      backgroundColor: theme.colors.card,
      borderRadius: 12,
      padding: 16,
      shadowColor: theme.colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: isDark ? 0.3 : 0.1,
      shadowRadius: 4,
      elevation: 3
    },
    infoRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.borderLight
    },
    label: {
      fontSize: 16,
      color: theme.colors.textSecondary,
      fontWeight: "500"
    },
    value: {
      fontSize: 16,
      color: theme.colors.text,
      fontWeight: "600"
    },
    comingSoon: {
      fontSize: 14,
      color: theme.colors.textSecondary,
      textAlign: "center",
      paddingVertical: 12
    },
    devDescription: {
      fontSize: 14,
      color: theme.colors.textSecondary,
      marginBottom: 12,
      lineHeight: 20
    },
    seedButton: {
      marginTop: 8
    },
    pickerRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingVertical: 12
    },
    optionButton: {
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 8,
      borderWidth: 2,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surface,
      marginHorizontal: 4,
      flex: 1,
      alignItems: "center"
    },
    optionButtonActive: {
      backgroundColor: theme.colors.primary,
      borderColor: theme.colors.primary
    },
    optionText: {
      fontSize: 14,
      color: theme.colors.text,
      fontWeight: "500"
    },
    optionTextActive: {
      color: "#FFFFFF",
      fontWeight: "600"
    },
    optionsContainer: {
      flexDirection: "row",
      marginTop: 8
    },
    themePreview: {
      marginTop: 12,
      padding: 16,
      borderRadius: 8,
      backgroundColor: theme.colors.surface,
      borderWidth: 1,
      borderColor: theme.colors.border
    },
    previewTitle: {
      fontSize: 14,
      fontWeight: "600",
      color: theme.colors.text,
      marginBottom: 12
    },
    colorRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 8
    },
    colorLabel: {
      fontSize: 12,
      color: theme.colors.textSecondary
    },
    colorSwatch: {
      width: 40,
      height: 24,
      borderRadius: 4,
      borderWidth: 1,
      borderColor: theme.colors.border
    }
  });

  return (
    <ScreenContainer>
      <ScrollView style={styles.container}>
        {/* Appearance Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t("settings.sections.appearance.title")}</Text>
          <View style={styles.card}>
            <View style={styles.infoRow} style={{ borderBottomWidth: 0 }}>
              <Text style={styles.label}>{t("settings.sections.appearance.theme")}</Text>
            </View>
            <View style={styles.optionsContainer}>
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  themeMode === ThemeMode.LIGHT && styles.optionButtonActive
                ]}
                onPress={() => handleThemeModeChange(ThemeMode.LIGHT)}
              >
                <Text
                  style={[
                    styles.optionText,
                    themeMode === ThemeMode.LIGHT && styles.optionTextActive
                  ]}
                >
                  {t("settings.sections.appearance.themeOptions.light")}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  themeMode === ThemeMode.DARK && styles.optionButtonActive
                ]}
                onPress={() => handleThemeModeChange(ThemeMode.DARK)}
              >
                <Text
                  style={[
                    styles.optionText,
                    themeMode === ThemeMode.DARK && styles.optionTextActive
                  ]}
                >
                  {t("settings.sections.appearance.themeOptions.dark")}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  themeMode === ThemeMode.AUTO && styles.optionButtonActive
                ]}
                onPress={() => handleThemeModeChange(ThemeMode.AUTO)}
              >
                <Text
                  style={[
                    styles.optionText,
                    themeMode === ThemeMode.AUTO && styles.optionTextActive
                  ]}
                >
                  {t("settings.sections.appearance.themeOptions.auto")}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Theme Preview */}
            <View style={styles.themePreview}>
              <Text style={styles.previewTitle}>Theme Colors</Text>
              <View style={styles.colorRow}>
                <Text style={styles.colorLabel}>Primary</Text>
                <View style={[styles.colorSwatch, { backgroundColor: theme.colors.primary }]} />
              </View>
              <View style={styles.colorRow}>
                <Text style={styles.colorLabel}>Background</Text>
                <View style={[styles.colorSwatch, { backgroundColor: theme.colors.background }]} />
              </View>
              <View style={styles.colorRow}>
                <Text style={styles.colorLabel}>Card</Text>
                <View style={[styles.colorSwatch, { backgroundColor: theme.colors.card }]} />
              </View>
              <View style={styles.colorRow}>
                <Text style={styles.colorLabel}>Text</Text>
                <View style={[styles.colorSwatch, { backgroundColor: theme.colors.text }]} />
              </View>
            </View>
          </View>
        </View>

        {/* Language Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t("settings.sections.language.title")}</Text>
          <View style={styles.card}>
            <View style={styles.infoRow} style={{ borderBottomWidth: 0 }}>
              <Text style={styles.label}>{t("settings.sections.language.current")}</Text>
            </View>
            <View style={styles.optionsContainer}>
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  i18n.language === "en" && styles.optionButtonActive
                ]}
                onPress={() => handleLanguageChange("en")}
              >
                <Text
                  style={[
                    styles.optionText,
                    i18n.language === "en" && styles.optionTextActive
                  ]}
                >
                  English
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  i18n.language === "vi" && styles.optionButtonActive
                ]}
                onPress={() => handleLanguageChange("vi")}
              >
                <Text
                  style={[
                    styles.optionText,
                    i18n.language === "vi" && styles.optionTextActive
                  ]}
                >
                  Tiếng Việt
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t("settings.sections.about.title")}</Text>
          <View style={styles.card}>
            <View style={styles.infoRow}>
              <Text style={styles.label}>{t("settings.sections.about.appName")}</Text>
              <Text style={styles.value}>FilmOS</Text>
            </View>
            <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
              <Text style={styles.label}>{t("settings.sections.about.version")}</Text>
              <Text style={styles.value}>1.0.0</Text>
            </View>
          </View>
        </View>

        {/* Data Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t("settings.sections.data.title")}</Text>
          <View style={styles.card}>
            <Text style={styles.comingSoon}>
              {t("settings.sections.data.comingSoon")}
            </Text>
          </View>
        </View>

        {/* Development Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t("settings.sections.development.title")}</Text>
          <View style={styles.card}>
            <Text style={styles.devDescription}>
              {t("settings.sections.development.description")}
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
