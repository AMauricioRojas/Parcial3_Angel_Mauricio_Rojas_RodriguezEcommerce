import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import ProductCard from '../components/ProductCard';

// 🔥 IMÁGENES ESTABLES (UNSPLASH)
const GAMES = [
  { 
    id: '1', 
    name: 'PlayStation 5 Slim', 
    price: '10499', 
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db',
    description: 'Consola de última generación con 1TB de almacenamiento SSD.' 
  },
  { 
    id: '2', 
    name: 'Elden Ring', 
    price: '1200', 
    image: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf',
    description: 'Explora las Tierras Intermedias en este épico RPG de acción.' 
  },
  { 
    id: '3', 
    name: 'Xbox Series X', 
    price: '11500', 
    image: 'https://images.unsplash.com/photo-1621259182978-fbf93132d53d',
    description: 'La Xbox más rápida y potente de la historia.' 
  },
  { 
    id: '4', 
    name: 'Nintendo Switch OLED', 
    price: '7200', 
    image: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e',
    description: 'Pantalla OLED de 7 pulgadas con colores intensos.' 
  },
  { 
    id: '5', 
    name: 'DualSense Edge', 
    price: '4200', 
    image: 'https://images.unsplash.com/photo-1592840496694-26d035b52b48',
    description: 'Control ultra personalizable diseñado para alto rendimiento.' 
  },
];

export default function ProductListScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Catálogo Game Hub</Text>

      <FlatList
        data={GAMES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard 
            name={item.name} 
            price={`$${item.price}`} 
            image={item.image}
            onPress={() => navigation.navigate('ProductDetail', { product: item })}
          />
        )}
        contentContainerStyle={{ paddingBottom: 40 }}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#0f172a", 
    paddingHorizontal: 15, 
    paddingTop: 10 
  },

  title: { 
    fontSize: 24, 
    fontWeight: "bold", 
    color: "#38bdf8", 
    marginVertical: 20 
  },
});