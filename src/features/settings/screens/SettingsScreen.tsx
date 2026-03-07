import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { Card } from "../../../components/Card";
import { ScreenContainer } from "../../../components/ScreenContainer";
import { saveLanguagePreference } from "../../../core/i18n/language.storage";
import {
  BORDER_RADIUS,
  BORDER_WIDTH,
  COLOR_SWATCH,
  FONT_SIZE,
  FONT_WEIGHT,
  SPACING,
  ThemeMode,
  useTheme
} from "../../../core/theme";

const LANGUAGE_CODE = {
  ENGLISH: "en",
  VIETNAMESE: "vi"
} as const;

const LANGUAGE_DISPLAY = {
  [LANGUAGE_CODE.ENGLISH]: "English",
  [LANGUAGE_CODE.VIETNAMESE]: "Tiếng Việt"
} as const;

const THEME_OPTIONS = [
  { value: ThemeMode.LIGHT, label: "Light", icon: "☀️" },
  { value: ThemeMode.DARK, label: "Dark", icon: "🌙" },
  { value: ThemeMode.AUTO, label: "Auto", icon: "🔄" }
] as const;

/**
 * SettingsScreen
 * App settings and configuration
 */
export default function SettingsScreen() {
  const { theme, themeMode, setThemeMode } = useTheme();
  const { t, i18n } = useTranslation();
  const [isThemeDropdownOpen, setIsThemeDropdownOpen] = useState(false);

  const handleThemeModeChange = (mode: ThemeMode) => {
    setThemeMode(mode);
    setIsThemeDropdownOpen(false);
  };

  const handleLanguageChange = async (lang: string) => {
    await i18n.changeLanguage(lang);
    await saveLanguagePreference(lang);
  };

  const getThemeLabel = (mode: ThemeMode) => {
    const option = THEME_OPTIONS.find((opt) => opt.value === mode);
    return option ? `${option.icon} ${option.label}` : mode;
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
    },
    dropdown: {
      marginTop: SPACING.SM,
      borderWidth: BORDER_WIDTH.DEFAULT,
      borderColor: theme.colors.border,
      borderRadius: BORDER_RADIUS.SM,
      backgroundColor: theme.colors.surface,
      position: "relative"
    },
    dropdownButton: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: SPACING.LG,
      paddingVertical: SPACING.MD,
      backgroundColor: theme.colors.surface
    },
    dropdownButtonText: {
      fontSize: FONT_SIZE.MD,
      color: theme.colors.text,
      fontWeight: FONT_WEIGHT.MEDIUM
    },
    dropdownArrow: {
      fontSize: FONT_SIZE.LG,
      color: theme.colors.textSecondary
    },
    dropdownMenu: {
      marginTop: SPACING.XS
    },
    dropdownMenuItem: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: SPACING.LG,
      paddingVertical: SPACING.MD,
      borderBottomWidth: BORDER_WIDTH.DEFAULT,
      borderBottomColor: theme.colors.borderLight
    },
    dropdownMenuItemLast: {
      borderBottomWidth: 0
    },
    dropdownMenuItemActive: {
      backgroundColor: theme.colors.primary + "20"
    },
    dropdownMenuItemText: {
      fontSize: FONT_SIZE.MD,
      color: theme.colors.text,
      fontWeight: FONT_WEIGHT.MEDIUM,
      marginLeft: SPACING.SM
    },
    dropdownMenuItemTextActive: {
      color: theme.colors.primary,
      fontWeight: FONT_WEIGHT.SEMIBOLD
    },
    dropdownCheckmark: {
      marginLeft: "auto",
      fontSize: FONT_SIZE.LG,
      color: theme.colors.primary
    }
  });

  return (
    <ScreenContainer showBackButton title={t("settings.title")}>
      <ScrollView style={styles.container}>
        {/* Appearance Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {t("settings.sections.appearance.title")}
          </Text>
          <Card>
            <Text style={styles.label}>
              {t("settings.sections.appearance.theme")}
            </Text>

            {/* Theme Dropdown */}
            <View style={styles.dropdown}>
              <TouchableOpacity
                style={styles.dropdownButton}
                onPress={() => setIsThemeDropdownOpen(!isThemeDropdownOpen)}
              >
                <Text style={styles.dropdownButtonText}>
                  {getThemeLabel(themeMode)}
                </Text>
                <Text style={styles.dropdownArrow}>
                  {isThemeDropdownOpen ? "▲" : "▼"}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Theme Dropdown Options */}
            {isThemeDropdownOpen && (
              <Card
                padding="none"
                radius="sm"
                shadow="lg"
                style={styles.dropdownMenu}
                showBorder
              >
                {THEME_OPTIONS.map((option, index) => (
                  <TouchableOpacity
                    key={option.value}
                    style={[
                      styles.dropdownMenuItem,
                      index === THEME_OPTIONS.length - 1 &&
                        styles.dropdownMenuItemLast,
                      themeMode === option.value &&
                        styles.dropdownMenuItemActive
                    ]}
                    onPress={() => handleThemeModeChange(option.value)}
                  >
                    <Text style={styles.dropdownButtonText}>{option.icon}</Text>
                    <Text
                      style={[
                        styles.dropdownMenuItemText,
                        themeMode === option.value &&
                          styles.dropdownMenuItemTextActive
                      ]}
                    >
                      {option.label}
                    </Text>
                    {themeMode === option.value && (
                      <Text style={styles.dropdownCheckmark}>✓</Text>
                    )}
                  </TouchableOpacity>
                ))}
              </Card>
            )}
          </Card>
        </View>

        {/* Language Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {t("settings.sections.language.title")}
          </Text>
          <Card>
            <Text style={styles.label}>
              {t("settings.sections.language.current")}
            </Text>
            <View style={styles.optionsContainer}>
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  i18n.language === LANGUAGE_CODE.ENGLISH &&
                    styles.optionButtonActive
                ]}
                onPress={() => handleLanguageChange(LANGUAGE_CODE.ENGLISH)}
              >
                <Text
                  style={[
                    styles.optionText,
                    i18n.language === LANGUAGE_CODE.ENGLISH &&
                      styles.optionTextActive
                  ]}
                >
                  🇬🇧 {LANGUAGE_DISPLAY[LANGUAGE_CODE.ENGLISH]}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.optionButton,
                  i18n.language === LANGUAGE_CODE.VIETNAMESE &&
                    styles.optionButtonActive
                ]}
                onPress={() => handleLanguageChange(LANGUAGE_CODE.VIETNAMESE)}
              >
                <Text
                  style={[
                    styles.optionText,
                    i18n.language === LANGUAGE_CODE.VIETNAMESE &&
                      styles.optionTextActive
                  ]}
                >
                  🇻🇳 {LANGUAGE_DISPLAY[LANGUAGE_CODE.VIETNAMESE]}
                </Text>
              </TouchableOpacity>
            </View>
          </Card>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {t("settings.sections.about.title")}
          </Text>
          <Card>
            <View style={styles.infoRow}>
              <Text style={styles.label}>
                {t("settings.sections.about.appName")}
              </Text>
              <Text style={styles.value}>FilmOS</Text>
            </View>
            <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
              <Text style={styles.label}>
                {t("settings.sections.about.version")}
              </Text>
              <Text style={styles.value}>1.0.0</Text>
            </View>
          </Card>
        </View>

        {/* Data Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {t("settings.sections.data.title")}
          </Text>
          <Card>
            <Text style={styles.comingSoon}>
              {t("settings.sections.data.comingSoon")}
            </Text>
          </Card>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
