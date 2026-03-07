import { useRouter } from "expo-router";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { ScreenContainer } from "../../../components/ScreenContainer";
import { ROLL_LIST } from "../../../core/database/rollList";
import { FONT_SIZE, FONT_WEIGHT, SPACING, useTheme } from "../../../core/theme";

interface FilmRoll {
  name: string;
  iso: number;
  type: string;
  grain: string;
  colorTone: string;
  bestFor: string[];
  image: string;
}

/**
 * RollListScreen
 * Displays a catalog of all available film rolls from ROLL_LIST
 */
export default function RollListScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const { theme } = useTheme();
  const { t } = useTranslation();

  const handleRollPress = (film: FilmRoll) => {
    router.push({
      pathname: "/create-roll",
      params: {
        name: film.name,
        iso: film.iso.toString()
      }
    } as any);
  };

  const filteredRolls = ROLL_LIST.filter((roll) => {
    const query = searchQuery.toLowerCase();
    return (
      roll.name.toLowerCase().includes(query) ||
      roll.type.toLowerCase().includes(query) ||
      roll.bestFor.some((tag) => tag.toLowerCase().includes(query))
    );
  });

  const renderRollItem = ({ item }: { item: FilmRoll }) => (
    <TouchableOpacity
      style={[
        styles.rollCard,
        {
          backgroundColor: theme.colors.card,
          shadowColor: theme.colors.shadow
        }
      ]}
      onPress={() => handleRollPress(item)}
      activeOpacity={0.7}
    >
      <Image source={{ uri: item.image }} style={styles.filmImage} />
      <View style={styles.rollCardContent}>
        <Text style={[styles.rollTitle, { color: theme.colors.text }]}>
          {item.name}
        </Text>
        <View style={styles.rollDetails}>
          <Text
            style={[
              styles.rollDetailText,
              { color: theme.colors.textSecondary }
            ]}
          >
            {t("rollCatalog.card.iso", { iso: item.iso })}
          </Text>
          <Text style={[styles.separator, { color: theme.colors.border }]}>
            •
          </Text>
          <Text
            style={[
              styles.rollDetailText,
              { color: theme.colors.textSecondary }
            ]}
          >
            {t("rollCatalog.card.grain", { grain: item.grain })}
          </Text>
        </View>
        <View style={styles.typeContainer}>
          <View style={[styles.typeBadge, getTypeBadgeColor(item.type)]}>
            <Text style={styles.typeText}>
              {t(`rollCatalog.card.types.${item.type}`)}
            </Text>
          </View>
          <View
            style={[
              styles.toneBadge,
              { backgroundColor: theme.colors.surface }
            ]}
          >
            <Text
              style={[styles.toneText, { color: theme.colors.textTertiary }]}
            >
              {item.colorTone}
            </Text>
          </View>
        </View>
        <View style={styles.tagsContainer}>
          {item.bestFor.map((tag) => (
            <View
              key={tag}
              style={[styles.tag, { backgroundColor: theme.colors.primary }]}
            >
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScreenContainer showBackButton>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.colors.text }]}>
            {t("rollCatalog.title")}
          </Text>
          <Text
            style={[styles.subtitle, { color: theme.colors.textSecondary }]}
          >
            {t(
              `rollCatalog.subtitle_${filteredRolls.length === 1 ? "one" : "other"}`,
              { count: filteredRolls.length }
            )}
          </Text>
        </View>

        <View style={styles.searchContainer}>
          <TextInput
            style={[
              styles.searchInput,
              {
                backgroundColor: theme.colors.surface,
                color: theme.colors.text
              }
            ]}
            placeholder={t("rollCatalog.search.placeholder")}
            placeholderTextColor={theme.colors.placeholder}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        <FlatList
          data={filteredRolls}
          renderItem={renderRollItem}
          keyExtractor={(item, index) => `${item.name}-${index}`}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </ScreenContainer>
  );
}

const getTypeBadgeColor = (type: string) => {
  switch (type) {
    case "color_negative":
      return styles.typeColorNegative;
    case "color_slide":
      return styles.typeColorSlide;
    case "black_white":
      return styles.typeBlackWhite;
    case "color_cinema":
      return styles.typeColorCinema;
    default:
      return styles.typeDefault;
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16
  },
  header: {
    marginBottom: 12
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 4
  },
  subtitle: {
    fontSize: FONT_SIZE.LG,
    fontWeight: FONT_WEIGHT.MEDIUM
  },
  searchContainer: {
    marginBottom: SPACING.LG
  },
  searchInput: {
    borderRadius: 10,
    padding: SPACING.MD,
    fontSize: FONT_SIZE.LG
  },
  listContent: {
    paddingBottom: SPACING.LG
  },
  rollCard: {
    borderRadius: SPACING.LG,
    marginBottom: SPACING.MD,
    overflow: "hidden",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: SPACING.SM,
    elevation: 4
  },
  filmImage: {
    width: "100%",
    height: 100,
    backgroundColor: "#F2F2F7"
  },
  rollCardContent: {
    padding: SPACING.LG
  },
  rollTitle: {
    fontSize: FONT_SIZE.XL,
    fontWeight: FONT_WEIGHT.BOLD,
    marginBottom: SPACING.SM
  },
  rollDetails: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.MD
  },
  rollDetailText: {
    fontSize: 15,
    fontWeight: FONT_WEIGHT.MEDIUM
  },
  separator: {
    fontSize: FONT_SIZE.MD,
    marginHorizontal: SPACING.SM
  },
  typeContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.MD,
    gap: SPACING.SM
  },
  typeBadge: {
    paddingHorizontal: SPACING.MD,
    paddingVertical: 6,
    borderRadius: 6
  },
  typeColorNegative: {
    backgroundColor: "#FFE5CC"
  },
  typeColorSlide: {
    backgroundColor: "#E5F5FF"
  },
  typeBlackWhite: {
    backgroundColor: "#E8E8E8"
  },
  typeColorCinema: {
    backgroundColor: "#FFE5F5"
  },
  typeDefault: {
    backgroundColor: "#F2F2F7"
  },
  typeText: {
    fontSize: FONT_SIZE.SM,
    fontWeight: FONT_WEIGHT.SEMIBOLD,
    color: "#000"
  },
  toneBadge: {
    paddingHorizontal: SPACING.MD,
    paddingVertical: 6,
    borderRadius: 6
  },
  toneText: {
    fontSize: FONT_SIZE.SM,
    fontWeight: FONT_WEIGHT.MEDIUM
  },
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: SPACING.XS,
    borderRadius: SPACING.XS
  },
  tagText: {
    fontSize: 11,
    fontWeight: FONT_WEIGHT.SEMIBOLD,
    color: "#FFF"
  }
});
