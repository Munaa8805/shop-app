import { Ionicons } from "@expo/vector-icons";
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export const SectionCard = ({ title, icon, children, onEdit }) => (
  <View style={styles.sectionCard}>
    <View style={styles.sectionHeader}>
      <View style={styles.titleRow}>
        <View style={styles.iconBox}>
          <Ionicons name={icon} size={20} color="#1A1A1A" />
        </View>
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      {onEdit && (
        <TouchableOpacity onPress={onEdit}>
          <Text style={styles.editText}>Change</Text>
        </TouchableOpacity>
      )}
    </View>
    <View style={styles.sectionContent}>
      {children}
    </View>
  </View>
);

export const CheckoutItem = ({ item }) => (
  <View style={styles.checkoutItem}>
    <Image source={item.image} style={styles.itemImage} />
    <View style={styles.itemInfo}>
      <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
      <Text style={styles.itemDetails}>
        {item.selectedSize ? `Size: ${item.selectedSize} | ` : ''}
        {item.selectedColor ? `Color: ${item.selectedColor}` : ''}
      </Text>
      <View style={styles.priceQtyRow}>
        <Text style={styles.itemPrice}>{item.price}</Text>
        <Text style={styles.itemQty}>x{item.quantity || 1}</Text>
      </View>
    </View>
  </View>
);

export const PriceSummary = ({ subtotal, shipping, tax, total }) => (
  <View style={styles.summaryContainer}>
    <View style={styles.priceRow}>
      <Text style={styles.priceLabel}>Subtotal</Text>
      <Text style={styles.priceValue}>{subtotal}</Text>
    </View>
    <View style={styles.priceRow}>
      <Text style={styles.priceLabel}>Shipping</Text>
      <Text style={styles.priceValue}>{shipping}</Text>
    </View>
    <View style={styles.priceRow}>
      <Text style={styles.priceLabel}>Tax</Text>
      <Text style={styles.priceValue}>{tax}</Text>
    </View>
    <View style={styles.divider} />
    <View style={styles.priceRow}>
      <Text style={[styles.priceLabel, styles.totalLabel]}>Total</Text>
      <Text style={[styles.priceValue, styles.totalValue]}>{total}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  sectionCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  editText: {
    fontSize: 14,
    color: '#FF3B30',
    fontWeight: '600',
  },
  sectionContent: {
    paddingLeft: 48,
  },
  checkoutItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: '#F8F9FA',
  },
  itemInfo: {
    flex: 1,
    marginLeft: 15,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  itemDetails: {
    fontSize: 12,
    color: '#8E8E93',
    marginBottom: 5,
  },
  priceQtyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FF3B30',
  },
  itemQty: {
    fontSize: 13,
    color: '#8E8E93',
    fontWeight: '600',
  },
  summaryContainer: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 30,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  priceLabel: {
    fontSize: 15,
    color: '#8E8E93',
  },
  priceValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  divider: {
    height: 1,
    backgroundColor: '#F2F2F7',
    marginVertical: 12,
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
