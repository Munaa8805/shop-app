import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CartFooter, CartItem, EmptyCart } from "../../components/cart/CartComponents";
import { Header } from "../../components/common/Headers";
import { useCart } from "../../context/CartContext";

export default function Cart() {
  const router = useRouter();
  const { cartItems, updateQuantity, removeFromCart, total } = useCart();

  const handleCheckout = () => {
    router.push('/checkout');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Header title="My Cart" />
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {cartItems.length > 0 ? (
          <View style={styles.itemsList}>
            <Text style={styles.countText}>{cartItems.length} Items in your cart</Text>
            {cartItems.map((item, index) => (
              <CartItem 
                key={item.id + (item.selectedSize || '') + (item.selectedColor || '')} 
                item={item} 
                onUpdateQuantity={updateQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </View>
        ) : (
          <EmptyCart onBrowse={() => router.push('/products')} />
        )}
      </ScrollView>

      {cartItems.length > 0 && (
        <CartFooter 
          total={total} 
          onCheckout={handleCheckout} 
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
  },
  itemsList: {
    paddingBottom: 20,
  },
  countText: {
    fontSize: 14,
    color: '#8E8E93',
    fontWeight: '600',
    marginBottom: 15,
  }
});
