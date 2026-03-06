import { useRouter } from "expo-router";
import React, { useState } from "react";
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

  const handleRollPress = (film: FilmRoll) => {
    router.push({
      pathname: "/create-roll",
      params: {
        filmBrand: film.name.split(" ")[0],
        filmModel: film.name.split(" ").slice(1).join(" "),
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
      style={styles.rollCard}
      onPress={() => handleRollPress(item)}
      activeOpacity={0.7}
    >
      <Image source={{ uri: item.image }} style={styles.filmImage} />
      <View style={styles.rollCardContent}>
        <Text style={styles.rollTitle}>{item.name}</Text>
        <View style={styles.rollDetails}>
          <Text style={styles.rollDetailText}>ISO {item.iso}</Text>
          <Text style={styles.separator}>•</Text>
          <Text style={styles.rollDetailText}>{item.grain} grain</Text>
        </View>
        <View style={styles.typeContainer}>
          <View style={[styles.typeBadge, getTypeBadgeColor(item.type)]}>
            <Text style={styles.typeText}>{formatType(item.type)}</Text>
          </View>
          <View style={styles.toneBadge}>
            <Text style={styles.toneText}>{item.colorTone}</Text>
          </View>
        </View>
        <View style={styles.tagsContainer}>
          {item.bestFor.map((tag) => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScreenContainer>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Film Catalog</Text>
          <Text style={styles.subtitle}>
            {filteredRolls.length} films available
          </Text>
        </View>

        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search films..."
            placeholderTextColor="#C7C7CC"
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

const formatType = (type: string): string => {
  return type
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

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
    color: "#000",
    marginBottom: 4
  },
  subtitle: {
    fontSize: 16,
    color: "#8E8E93",
    fontWeight: "500"
  },
  searchContainer: {
    marginBottom: 16
  },
  searchInput: {
    backgroundColor: "#F2F2F7",
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: "#000"
  },
  listContent: {
    paddingBottom: 16
  },
  rollCard: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    marginBottom: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4
  },
  filmImage: {
    width: "100%",
    height: 100,
    backgroundColor: "#F2F2F7"
  },
  rollCardContent: {
    padding: 16
  },
  rollTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#000",
    marginBottom: 8
  },
  rollDetails: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12
  },
  rollDetailText: {
    fontSize: 15,
    color: "#8E8E93",
    fontWeight: "500"
  },
  separator: {
    fontSize: 14,
    color: "#C7C7CC",
    marginHorizontal: 8
  },
  typeContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 8
  },
  typeBadge: {
    paddingHorizontal: 12,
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
    fontSize: 12,
    fontWeight: "600",
    color: "#000"
  },
  toneBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: "#F2F2F7"
  },
  toneText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#666"
  },
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6
  },
  tag: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4
  },
  tagText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#FFF"
  }
});
