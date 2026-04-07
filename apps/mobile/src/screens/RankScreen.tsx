import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RankScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Rank your coffees</Text>
        <Text style={styles.subtitle}>
          Compare two coffees — which one did you enjoy more?
        </Text>

        <View style={styles.vsContainer}>
          <View style={styles.card}>
            <Text style={styles.cardEmoji}>☕</Text>
            <Text style={styles.cardText}>Log at least 2 coffees to start ranking</Text>
          </View>

          <Text style={styles.vs}>vs</Text>

          <View style={styles.card}>
            <Text style={styles.cardEmoji}>☕</Text>
            <Text style={styles.cardText}>Your entries will appear here</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.skipButton}>
          <Text style={styles.skipText}>Too hard to choose</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FDFBF7" },
  content: { flex: 1, padding: 20, justifyContent: "center" },
  title: { fontSize: 28, fontWeight: "700", color: "#1B0E04", textAlign: "center" },
  subtitle: {
    fontSize: 15, color: "#8B7355", textAlign: "center", marginTop: 8, marginBottom: 32,
  },
  vsContainer: { alignItems: "center", gap: 16 },
  card: {
    backgroundColor: "#F5F0E8",
    borderRadius: 16,
    padding: 32,
    width: "100%",
    alignItems: "center",
  },
  cardEmoji: { fontSize: 40, marginBottom: 12 },
  cardText: { fontSize: 14, color: "#8B7355", textAlign: "center" },
  vs: { fontSize: 20, fontWeight: "700", color: "#1B0E04" },
  skipButton: {
    marginTop: 24,
    padding: 14,
    alignItems: "center",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E0D6C8",
  },
  skipText: { fontSize: 14, color: "#8B7355" },
});
