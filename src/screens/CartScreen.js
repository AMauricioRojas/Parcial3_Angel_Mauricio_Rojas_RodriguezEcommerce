import React from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function CartScreen({ cart, setCart }) {
  const total = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);

  const removeItem = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mi Carrito</Text>
        <View style={styles.badge}><Text style={styles.badgeText}>{cart.length}</Text></View>
      </View>

      <FlatList
        data={cart}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.cartItem}>
            <Image source={{ uri: item.image }} style={styles.itemImage} resizeMode="contain" />
            <View style={{ flex: 1 }}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemPrice}>${item.price}</Text>
            </View>
            <TouchableOpacity onPress={() => removeItem(index)}>
              <Ionicons name="trash-outline" size={24} color="#ef4444" />
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>¡Tu carrito está vacío!</Text>}
      />

      {cart.length > 0 && (
        <View style={styles.footer}>
          <Text style={styles.totalText}>Total: ${total.toLocaleString()}</Text>
          <TouchableOpacity style={styles.clearButton} onPress={() => setCart([])}>
            <Text style={styles.clearButtonText}>VACIAR TODO</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a", padding: 20, paddingTop: 50 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 26, fontWeight: "bold", color: "#38bdf8" },
  badge: { backgroundColor: '#38bdf8', borderRadius: 15, paddingHorizontal: 10, marginLeft: 10 },
  badgeText: { color: '#0f172a', fontWeight: 'bold' },
  cartItem: { flexDirection: "row", backgroundColor: "#1e293b", padding: 15, borderRadius: 15, marginBottom: 12, alignItems: "center" },
  itemImage: { width: 60, height: 60, borderRadius: 8, marginRight: 15, backgroundColor: '#fff' },
  itemName: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  itemPrice: { color: "#4ade80", fontSize: 14 },
  emptyText: { color: "#94a3b8", textAlign: "center", marginTop: 50 },
  footer: { borderTopWidth: 1, borderColor: "#334155", paddingTop: 20 },
  totalText: { color: "#fff", fontSize: 24, fontWeight: "bold", textAlign: 'right', marginBottom: 15 },
  clearButton: { backgroundColor: "#ef4444", padding: 16, borderRadius: 12, alignItems: "center" },
  clearButtonText: { color: "#fff", fontWeight: "bold" }
});