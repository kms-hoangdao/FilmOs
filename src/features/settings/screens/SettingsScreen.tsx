import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { ScreenContainer } from "../../../components/ScreenContainer";

/**
 * SettingsScreen
 * App settings and configuration
 */
export default function SettingsScreen() {
  return (
    <ScreenContainer>
      <ScrollView style={styles.container}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <View style={styles.card}>
            <View style={styles.infoRow}>
              <Text style={styles.label}>App Name</Text>
              <Text style={styles.value}>FilmOS</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Version</Text>
              <Text style={styles.value}>1.0.0</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data</Text>
          <View style={styles.card}>
            <Text style={styles.comingSoon}>
              Export and import features coming soon
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Development</Text>
          <View style={styles.card}>
            <Text style={styles.devDescription}>
              Add 3-4 sample photos to rolls that don't have any photos yet
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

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
    color: "#000"
  },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F2F2F7"
  },
  label: {
    fontSize: 16,
    color: "#8E8E93",
    fontWeight: "500"
  },
  value: {
    fontSize: 16,
    color: "#000",
    fontWeight: "600"
  },
  comingSoon: {
    fontSize: 14,
    color: "#8E8E93",
    textAlign: "center",
    paddingVertical: 12
  },
  devDescription: {
    fontSize: 14,
    color: "#8E8E93",
    marginBottom: 12,
    lineHeight: 20
  },
  seedButton: {
    marginTop: 8
  }
});
