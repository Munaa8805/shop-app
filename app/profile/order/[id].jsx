import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useMemo } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SecondaryHeader } from "../../../components/common/Headers";

const MOCK_ORDERS_DETAILS = {
  '4582': {
    id: '4582',
    date: 'Oct 12, 2023',
    status: 'Delivered',
    total: '$245.00',
    shippingAddress: '123 Premium Street, Design Valley, Los Angeles, CA 90210',
    paymentMethod: 'Mastercard •••• 5678',
    items: [
      { id: '1', name: 'Premium Sneakers', price: '$120.00', quantity: 1, image: require('../../../assets/images/sneakers.png'), size: '42', color: 'Black' },
      { id: '2', name: 'Cotton T-Shirt', price: '$35.00', quantity: 2, image: require('../../../assets/images/tshirt.png'), size: 'L', color: 'White' },
      { id: '101', name: 'Ultra Boost Sneakers', price: '$55.00', quantity: 1, image: require('../../../assets/images/sneakers.png'), size: '41', color: 'Red' }
    ],
    trackingNumber: 'TRK92837465'
  },
  '4521': {
    id: '4521',
    date: 'Sep 28, 2023',
    status: 'Shipped',
    total: '$120.00',
    shippingAddress: '123 Premium Street, Design Valley, Los Angeles, CA 90210',
    paymentMethod: 'Visa •••• 1234',
    items: [
      { id: '1', name: 'Premium Sneakers', price: '$120.00', quantity: 1, image: require('../../../assets/images/sneakers.png'), size: '43', color: 'Blue' }
    ],
    trackingNumber: 'TRK10293847'
  },
  // Add more as needed...
};

export default function OrderDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const order = useMemo(() => {
    return MOCK_ORDERS_DETAILS[id] || MOCK_ORDERS_DETAILS['4582'];
  }, [id]);

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'delivered': return '#34C759';
      case 'processing': return '#FF9500';
      case 'shipped': return '#007AFF';
      case 'cancelled': return '#FF3B30';
      default: return '#8E8E93';
    }
  };

  const subtotalValue = parseFloat(order.total.replace('$', '')) || 0;
  const shipping = subtotalValue > 500 ? 0 : 10;
  const tax = subtotalValue * 0.15;
  const grandTotal = subtotalValue + shipping + tax;

  return (
    <SafeAreaView style={styles.container}>
      <SecondaryHeader title={`Order #${order.id}`} onBack={() => router.back()} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* ... existing status section ... */}
        <View style={styles.statusSection}>
           <View style={[styles.statusBadge, { backgroundColor: getStatusColor(order.status) + '20' }]}>
             <Text style={[styles.statusText, { color: getStatusColor(order.status) }]}>{order.status}</Text>
           </View>
           <Text style={styles.orderDate}>Placed on {order.date}</Text>
        </View>

        {/* ... existing info card ... */}
        <View style={styles.infoCard}>
          <Text style={styles.sectionTitle}>Order Information</Text>
          <View style={styles.infoRow}>
            <View style={styles.iconBox}>
              <Ionicons name="location-outline" size={20} color="#1A1A1A" />
            </View>
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoLabel}>Shipping Address</Text>
              <Text style={styles.infoValue}>{order.shippingAddress}</Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <View style={styles.iconBox}>
              <Ionicons name="card-outline" size={20} color="#1A1A1A" />
            </View>
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoLabel}>Payment Method</Text>
              <Text style={styles.infoValue}>{order.paymentMethod}</Text>
            </View>
          </View>
          {order.trackingNumber && (
            <>
              <View style={styles.divider} />
              <View style={styles.infoRow}>
                <View style={styles.iconBox}>
                  <Ionicons name="bus-outline" size={20} color="#1A1A1A" />
                </View>
                <View style={styles.infoTextContainer}>
                  <Text style={styles.infoLabel}>Tracking Number</Text>
                  <Text style={styles.infoValue}>{order.trackingNumber}</Text>
                </View>
              </View>
            </>
          )}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Items ({order.items.length})</Text>
        </View>

        {order.items.map((item, index) => (
          <View key={index} style={styles.itemCard}>
            <Image source={item.image} style={styles.itemImage} />
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemDetails}>Size: {item.size} | Color: {item.color}</Text>
              <View style={styles.priceRow}>
                <Text style={styles.itemPrice}>{item.price}</Text>
                <Text style={styles.itemQty}>x{item.quantity}</Text>
              </View>
            </View>
          </View>
        ))}

        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>{order.total}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Shipping Fee</Text>
            <Text style={styles.summaryValue}>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Tax (15%)</Text>
            <Text style={styles.summaryValue}>$${tax.toFixed(2)}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>$${grandTotal.toFixed(2)}</Text>
          </View>
        </View>
      </ScrollView>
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
    paddingBottom: 40,
  },
  statusSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statusBadge: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  orderDate: {
    fontSize: 14,
    color: '#8E8E93',
    fontWeight: '500',
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 25,
    padding: 20,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1A1A1A',
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 13,
    color: '#8E8E93',
    fontWeight: '600',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 15,
    color: '#1A1A1A',
    fontWeight: '600',
    lineHeight: 20,
  },
  divider: {
    height: 1,
    backgroundColor: '#F2F2F7',
    marginVertical: 15,
  },
  sectionHeader: {
    marginBottom: 15,
  },
  itemCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 15,
    marginBottom: 15,
    alignItems: 'center',
  },
  itemImage: {
    width: 70,
    height: 70,
    borderRadius: 15,
    backgroundColor: '#F8F9FA',
  },
  itemInfo: {
    flex: 1,
    marginLeft: 15,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  itemDetails: {
    fontSize: 13,
    color: '#8E8E93',
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FF3B30',
  },
  itemQty: {
    fontSize: 14,
    color: '#8E8E93',
    fontWeight: '600',
  },
  summaryCard: {
    backgroundColor: '#fff',
    borderRadius: 25,
    padding: 20,
    marginTop: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 15,
    color: '#8E8E93',
  },
  summaryValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  totalValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FF3B30',
  },
});
