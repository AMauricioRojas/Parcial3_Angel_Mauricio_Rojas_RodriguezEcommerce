import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Image source={require("../../assets/twitchlogo.jpg")} style={styles.image} />
      <Text style={styles.name}>Gamer Pro</Text>
      <Text style={styles.email}>usuario@gamehub.com</Text>
      <View style={styles.statsContainer}>
        <Text style={styles.statsText}>🎮 Nivel: Legendario</Text>
        <Text style={styles.statsText}>🏆 Logros: 100%</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a", justifyContent: "center", alignItems: "center" },
  image: { width: 120, height: 120, borderRadius: 60, borderWidth: 3, borderColor: "#38bdf8", marginBottom: 20 },
  name: { fontSize: 24, fontWeight: "bold", color: "#fff" },
  email: { fontSize: 16, color: "#94a3b8", marginTop: 5 },
  statsContainer: { marginTop: 30, backgroundColor: "#1e293b", padding: 20, borderRadius: 15, width: "80%", alignItems: "center" },
  statsText: { color: "#4ade80", fontSize: 18, fontWeight: "bold", marginVertical: 5 }
});