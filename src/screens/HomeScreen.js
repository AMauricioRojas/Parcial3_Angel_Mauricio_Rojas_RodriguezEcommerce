import React from "react";
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from "react-native";

export default function HomeScreen({ navigation }) {
  const categories = ['Consolas', 'Juegos', 'Controles', 'PC Master', 'Ofertas'];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image source={require("../../assets/twitchlogo.jpg")} style={styles.logo} />
        <Text style={styles.brandName}>GAME HUB</Text>
      </View>

      {/* OPCIÓN A: CATEGORÍAS */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
        {categories.map((cat, i) => (
          <View key={i} style={styles.chip}>
            <Text style={styles.chipText}>{cat}</Text>
          </View>
        ))}
      </ScrollView>

      <Image source={require("../../assets/images/banner.png")} style={styles.banner} resizeMode="cover" />

      <Text style={styles.sectionTitle}>Lo más buscado</Text>
      <View style={styles.featuredContainer}>
        <TouchableOpacity style={styles.productCard} onPress={() => navigation.navigate("ProductList")}>
          <Image source={{ uri: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db" }} style={styles.productImage} resizeMode="contain" />
          <Text style={styles.productName}>Consolas</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.productCard} onPress={() => navigation.navigate("ProductList")}>
          <Image source={{ uri: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf" }} style={styles.productImage} resizeMode="contain" />
          <Text style={styles.productName}>Juegos</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.buttonSection}>
        <TouchableOpacity style={styles.mainButton} onPress={() => navigation.navigate("ProductList")}>
          <Text style={styles.buttonText}>ENTRAR AL CATÁLOGO</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a" },
  header: { alignItems: "center", marginTop: 40 },
  logo: { width: 80, height: 80, borderRadius: 40 },
  brandName: { fontSize: 26, fontWeight: "bold", color: "#38bdf8", marginTop: 10 },
  catScroll: { paddingLeft: 20, marginVertical: 20 },
  chip: { backgroundColor: '#1e293b', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, marginRight: 10, borderWidth: 1, borderColor: '#38bdf8' },
  chipText: { color: '#38bdf8', fontWeight: 'bold' },
  banner: { width: "90%", height: 150, alignSelf: "center", borderRadius: 15 },
  sectionTitle: { fontSize: 20, fontWeight: "bold", color: "#fff", marginLeft: 20, marginTop: 25 },
  featuredContainer: { flexDirection: "row", justifyContent: "space-around", padding: 20 },
  productCard: { backgroundColor: "#1e293b", width: "45%", padding: 15, borderRadius: 15, alignItems: "center" },
  productImage: { width: 90, height: 90 },
  productName: { color: "#fff", marginTop: 10, fontWeight: "bold" },
  buttonSection: { paddingHorizontal: 25, paddingBottom: 40 },
  mainButton: { backgroundColor: "#38bdf8", padding: 18, borderRadius: 12, alignItems: "center" },
  buttonText: { color: "#0f172a", fontWeight: "bold", fontSize: 16 },
});