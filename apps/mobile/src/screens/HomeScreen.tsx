import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.logo}>cupio</Text>
        <Text style={styles.tagline}>Your coffee journey starts here</Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Coffees logged</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Cafés visited</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>—</Text>
            <Text style={styles.statLabel}>Top origin</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>+ Log a coffee</Text>
        </TouchableOpacity>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent activity</Text>
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>
              No entries yet. Log your first coffee to get started!
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FDFBF7",
  },
  content: {
    padding: 20,
  },
  logo: {
    fontSize: 36,
    fontWeight: "700",
    color: "#1B0E04",
    letterSpacing: -1,
  },
  tagline: {
    fontSize: 16,
    color: "#8B7355",
    marginTop: 4,
    marginBottom: 24,
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#F5F0E8",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "600",
    color: "#1B0E04",
  },
  statLabel: {
    fontSize: 12,
    color: "#8B7355",
    marginTop: 4,
  },
  addButton: {
    backgroundColor: "#1B0E04",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginBottom: 32,
  },
  addButtonText: {
    color: "#FDFBF7",
    fontSize: 16,
    fontWeight: "600",
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1B0E04",
    marginBottom: 12,
  },
  emptyState: {
    backgroundColor: "#F5F0E8",
    borderRadius: 12,
    padding: 24,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 14,
    color: "#8B7355",
    textAlign: "center",
  },
});
