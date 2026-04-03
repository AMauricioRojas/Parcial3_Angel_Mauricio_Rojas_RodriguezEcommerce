import React from "react";
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, Alert } from "react-native";

export default function ProductDetailScreen({ route, cart, setCart }) {
  const { product } = route.params;

  const handleAddToCart = () => {
    setCart([...cart, product]);
    Alert.alert("¡Éxito!", `${product.name} se añadió al carrito.`);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.category}>Producto Oficial</Text>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>${product.price}</Text>
        <Text style={styles.descriptionTitle}>Descripción</Text>
        <Text style={styles.description}>{product.description}</Text>
        <TouchableOpacity style={styles.buyButton} onPress={handleAddToCart}>
          <Text style={styles.buyButtonText}>AÑADIR AL CARRITO</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a" },
  imageContainer: { backgroundColor: "#fff", height: 300, justifyContent: "center" },
  image: { width: "100%", height: "90%" },
  infoContainer: { padding: 20 },
  category: { color: "#38bdf8", fontWeight: "bold", fontSize: 12 },
  name: { fontSize: 28, fontWeight: "bold", color: "#fff", marginVertical: 10 },
  price: { fontSize: 24, color: "#4ade80", fontWeight: "bold", marginBottom: 20 },
  descriptionTitle: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  description: { color: "#94a3b8", fontSize: 16, lineHeight: 24, marginTop: 10, marginBottom: 30 },
  buyButton: { backgroundColor: "#38bdf8", padding: 18, borderRadius: 12, alignItems: "center" },
  buyButtonText: { color: "#0f172a", fontWeight: "bold", fontSize: 18 },
});