import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SecondaryHeader } from "../../components/common/Headers";
import { ProductCard } from "../../components/common/ProductCard";
import { useCart } from "../../context/CartContext";

export default function Wishlist() {
  const router = useRouter();
  const { wishlistItems } = useCart();

  const handleProductPress = (product) => {
    router.push(`/product/${product.id}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <SecondaryHeader title="My Wishlist" onBack={() => router.back()} />

      <FlatList
        data={wishlistItems}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={wishlistItems.length > 0 ? styles.columnWrapper : null}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ProductCard 
            product={item} 
            onPress={handleProductPress} 
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <View style={styles.iconCircle}>
              <Ionicons name="heart-outline" size={60} color="#FF3B30" />
            </View>
            <Text style={styles.emptyTitle}>Your wishlist is empty</Text>
            <Text style={styles.emptySubtitle}>Tap the heart on any product to save it for later.</Text>
            <TouchableOpacity 
              style={styles.browseBtn}
              onPress={() => router.push('/products')}
            >
              <Text style={styles.browseText}>Explore Products</Text>
            </TouchableOpacity>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  listContent: {
    padding: 15,
    paddingBottom: 40,
    flexGrow: 1,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 80,
    paddingHorizontal: 40,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#FFF0EF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A1A1A',
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#8E8E93',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  browseBtn: {
    backgroundColor: '#1A1A1A',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 15,
  },
  browseText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
