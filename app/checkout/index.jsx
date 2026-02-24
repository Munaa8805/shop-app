import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
    CheckoutItem,
    PriceSummary,
    SectionCard
} from "../../components/checkout/CheckoutComponents";
import { SecondaryHeader } from "../../components/common/Headers";
import { PrimaryButton } from "../../components/profile/ProfileComponents";
import { useCart } from "../../context/CartContext";
import { useUser } from "../../context/UserContext";

export default function Checkout() {
  const router = useRouter();
  const { cartItems, total, clearCart } = useCart();
  const { address, paymentMethod } = useUser();
  const [isSuccess, setIsSuccess] = useState(false);

  const subtotalValue = parseFloat(total.replace('$', '')) || 0;
  const shipping = subtotalValue > 500 ? 0.00 : 10.00;
  const tax = subtotalValue * 0.15;
  const grandTotal = subtotalValue + shipping + tax;

  const handlePlaceOrder = () => {
    // In a real app, this would call an API
    setIsSuccess(true);
    setTimeout(() => {
      clearCart();
    }, 500);
  };

  const handleContinueShopping = () => {
    setIsSuccess(false);
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.container}>
      <SecondaryHeader 
        title="Checkout" 
        onBack={() => router.back()} 
      />

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={styles.scrollContent}
      >
        <SectionCard title="Shipping Address" icon="location-outline" onEdit={() => router.push('/profile/address')}>
          <Text style={styles.addressName}>{address.name}</Text>
          <Text style={styles.addressText}>{address.street}</Text>
          <Text style={styles.addressText}>{address.city}, {address.state} {address.zipCode}</Text>
        </SectionCard>

        <SectionCard title="Payment Method" icon="card-outline" onEdit={() => router.push('/profile/payment')}>
          <View style={styles.paymentRow}>
            <View style={styles.cardType}>
              <Ionicons name="card" size={20} color="#1A1A1A" />
            </View>
            <Text style={styles.paymentText}>{paymentMethod.type} Ending in •••• {paymentMethod.lastFour}</Text>
          </View>
        </SectionCard>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          <Text style={styles.itemCount}>{cartItems.length} Items</Text>
        </View>

        <View style={styles.itemsContainer}>
          {cartItems.map((item, index) => (
            <CheckoutItem key={index} item={item} />
          ))}
        </View>

        <PriceSummary 
          subtotal={total}
          shipping={`$${shipping.toFixed(2)}`}
          tax={`$${tax.toFixed(2)}`}
          total={`$${grandTotal.toFixed(2)}`}
        />
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton 
          label="Place Order" 
          onPress={handlePlaceOrder} 
        />
      </View>

      {/* Success Modal */}
      <Modal visible={isSuccess} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.successCard}>
            <View style={styles.successIconBox}>
              <Ionicons name="checkmark-circle" size={80} color="#34C759" />
            </View>
            <Text style={styles.successTitle}>Order Success!</Text>
            <Text style={styles.successSubtitle}>
              Your order has been placed successfully. For more details check your orders page.
            </Text>
            <PrimaryButton 
              label="Continue Shopping" 
              onPress={handleContinueShopping} 
              style={styles.continueBtn}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 120,
  },
  addressName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 5,
  },
  addressText: {
    fontSize: 14,
    color: '#8E8E93',
    lineHeight: 20,
  },
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardType: {
    width: 40,
    height: 25,
    backgroundColor: '#F8F9FA',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  paymentText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  itemCount: {
    fontSize: 14,
    color: '#8E8E93',
    fontWeight: '600',
  },
  itemsContainer: {
    marginBottom: 20,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: 25,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#F2F2F7',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  successCard: {
    backgroundColor: '#fff',
    borderRadius: 30,
    padding: 30,
    width: '100%',
    alignItems: 'center',
  },
  successIconBox: {
    marginBottom: 20,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 15,
  },
  successSubtitle: {
    fontSize: 16,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 30,
  },
  continueBtn: {
    width: '100%',
  }
});
