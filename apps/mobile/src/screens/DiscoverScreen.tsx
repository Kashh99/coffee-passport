import React from "react";
import { View, Text, StyleSheet, TextInput, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DiscoverScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Discover</Text>

        <TextInput
          style={styles.searchInput}
          placeholder="Search cafés, beans, roasters..."
          placeholderTextColor="#8B7355"
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nearby cafés</Text>
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>
              Enable location to discover cafés near you
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trending in Toronto</Text>
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>
              Coming soon — see what your city is drinking
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FDFBF7" },
  content: { padding: 20 },
  title: { fontSize: 28, fontWeight: "700", color: "#1B0E04", marginBottom: 16 },
  searchInput: {
    backgroundColor: "#F5F0E8",
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: "#1B0E04",
    marginBottom: 24,
  },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: "600", color: "#1B0E04", marginBottom: 12 },
  emptyState: {
    backgroundColor: "#F5F0E8",
    borderRadius: 12,
    padding: 24,
    alignItems: "center",
  },
  emptyText: { fontSize: 14, color: "#8B7355", textAlign: "center" },
});
