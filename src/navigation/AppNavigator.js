import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "../screens/HomeScreen";
import ProductListScreen from "../screens/ProductListScreen";
import ProductDetailScreen from "../screens/ProductDetailScreen";
import CartScreen from "../screens/CartScreen";
import ProfileScreen from "../screens/ProfileScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeStack({ cart, setCart }) {
  return (
    <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#0f172a' }, headerTintColor: '#38bdf8' }}>
      <Stack.Screen name="HomeMain" component={HomeScreen} options={{ title: "Game Hub" }} />
      <Stack.Screen name="ProductList" component={ProductListScreen} options={{ title: "Catálogo" }} />
      <Stack.Screen name="ProductDetail">
        {(props) => <ProductDetailScreen {...props} cart={cart} setCart={setCart} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  const [cart, setCart] = useState([]);

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: { backgroundColor: "#1e293b", borderTopWidth: 0, height: 65, paddingBottom: 10 },
          tabBarActiveTintColor: "#38bdf8",
          tabBarInactiveTintColor: "#94a3b8",
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === "Inicio") iconName = focused ? "home" : "home-outline";
            else if (route.name === "Carrito") iconName = focused ? "cart" : "cart-outline";
            else if (route.name === "Perfil") iconName = focused ? "person" : "person-outline";
            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Inicio">
          {(props) => <HomeStack {...props} cart={cart} setCart={setCart} />}
        </Tab.Screen>
        <Tab.Screen name="Carrito">
          {(props) => <CartScreen {...props} cart={cart} setCart={setCart} />}
        </Tab.Screen>
        <Tab.Screen name="Perfil" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}