import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>?</Text>
          </View>
          <Text style={styles.username}>@username</Text>
          <Text style={styles.joinDate}>Joined April 2026</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Coffees</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Taste profile</Text>
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>
              Log and rank coffees to build your taste profile
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top ranked</Text>
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>
              Your highest-rated coffees will appear here
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.settingsButton}>
          <Text style={styles.settingsText}>Settings</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FDFBF7" },
  content: { padding: 20 },
  avatarContainer: { alignItems: "center", marginBottom: 24 },
  avatar: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: "#1B0E04",
    alignItems: "center", justifyContent: "center", marginBottom: 12,
  },
  avatarText: { fontSize: 28, color: "#FDFBF7" },
  username: { fontSize: 20, fontWeight: "600", color: "#1B0E04" },
  joinDate: { fontSize: 13, color: "#8B7355", marginTop: 4 },
  statsRow: {
    flexDirection: "row", justifyContent: "space-around",
    backgroundColor: "#F5F0E8", borderRadius: 12, padding: 16, marginBottom: 24,
  },
  stat: { alignItems: "center" },
  statNumber: { fontSize: 22, fontWeight: "600", color: "#1B0E04" },
  statLabel: { fontSize: 12, color: "#8B7355", marginTop: 2 },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: "600", color: "#1B0E04", marginBottom: 12 },
  emptyState: {
    backgroundColor: "#F5F0E8", borderRadius: 12, padding: 24, alignItems: "center",
  },
  emptyText: { fontSize: 14, color: "#8B7355", textAlign: "center" },
  settingsButton: {
    padding: 14, alignItems: "center", borderRadius: 12,
    borderWidth: 1, borderColor: "#E0D6C8",
  },
  settingsText: { fontSize: 14, color: "#8B7355" },
});
