import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const categories = [
  { id: 1, name: "Shoes", icon: "👟" },
  { id: 2, name: "Phones", icon: "📱" },
  { id: 3, name: "Fashion", icon: "👕" },
  { id: 4, name: "Laptop", icon: "💻" },
];

const products = [
  {
    id: 1,
    name: "Nike Shoes",
    price: "$120",
    image: "https://picsum.photos/200?1",
  },
  {
    id: 2,
    name: "iPhone",
    price: "$999",
    image: "https://picsum.photos/200?2",
  },
  {
    id: 3,
    name: "Headphones",
    price: "$80",
    image: "https://picsum.photos/200?3",
  },
];

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.hello}>👋 Hello</Text>
          <Text style={styles.name}>Rajan</Text>
        </View>

        <View style={styles.profile}>
          <Ionicons name="person" size={28} color="#fff" />
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="gray" />
        <TextInput
          placeholder="Search products..."
          style={styles.input}
        />
      </View>

      {/* Banner */}
      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>🔥 Summer Sale</Text>
        <Text style={styles.bannerText}>
          Up to 50% OFF on selected items
        </Text>
      </View>

      {/* Categories */}
      <Text style={styles.sectionTitle}>Categories</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {categories.map((item) => (
          <View key={item.id} style={styles.categoryCard}>
            <Text style={styles.categoryIcon}>{item.icon}</Text>
            <Text>{item.name}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Products */}
      <Text style={styles.sectionTitle}>Popular Products</Text>

      <View style={styles.products}>
        {products.map((item) => (
          <View key={item.id} style={styles.card}>
            <Image
              source={{ uri: item.image }}
              style={styles.image}
            />

            <Text style={styles.productName}>{item.name}</Text>

            <Text style={styles.price}>{item.price}</Text>

            <View style={styles.rating}>
              <Ionicons name="star" size={16} color="#FFD700" />
              <Text>4.8</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F6FA",
    padding: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 40,
    marginBottom: 20,
  },

  hello: {
    fontSize: 18,
    color: "gray",
  },

  name: {
    fontSize: 28,
    fontWeight: "bold",
  },

  profile: {
    backgroundColor: "#6C63FF",
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },

  searchContainer: {
    backgroundColor: "#fff",
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    height: 55,
    elevation: 4,
    marginBottom: 20,
  },

  input: {
    marginLeft: 10,
    flex: 1,
  },

  banner: {
    backgroundColor: "#6C63FF",
    borderRadius: 20,
    padding: 20,
    marginBottom: 25,
  },

  bannerTitle: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },

  bannerText: {
    color: "#fff",
    marginTop: 8,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },

  categoryCard: {
    width: 90,
    height: 90,
    backgroundColor: "#fff",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
    elevation: 4,
  },

  categoryIcon: {
    fontSize: 30,
    marginBottom: 8,
  },

  products: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 10,
    marginBottom: 20,
    elevation: 5,
  },

  image: {
    width: "100%",
    height: 120,
    borderRadius: 12,
  },

  productName: {
    marginTop: 10,
    fontWeight: "bold",
    fontSize: 16,
  },

  price: {
    color: "#6C63FF",
    fontWeight: "bold",
    marginTop: 5,
  },

  rating: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    gap: 5,
  },
});