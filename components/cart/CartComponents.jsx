import { Ionicons } from "@expo/vector-icons";
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export const CartItem = ({ item, onUpdateQuantity, onRemove }) => (
  <View style={styles.itemContainer}>
    {item.image ? (
      <Image source={item.image} style={styles.itemImage} resizeMode="cover" />
    ) : (
      <View style={styles.itemImagePlaceholder} />
    )}
    <View style={styles.itemInfo}>
      <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
      <Text style={styles.itemMeta}>{item.category} {item.selectedSize ? `• Size ${item.selectedSize}` : ''}</Text>
      <Text style={styles.itemPrice}>{item.price}</Text>
      
      <View style={styles.quantityRow}>
        <View style={styles.quantityControls}>
          <TouchableOpacity 
            style={styles.qtyBtn} 
            onPress={() => onUpdateQuantity(item.id, -1)}
          >
            <Ionicons name="remove" size={18} color="#1A1A1A" />
          </TouchableOpacity>
          <Text style={styles.qtyText}>{item.quantity || 1}</Text>
          <TouchableOpacity 
            style={styles.qtyBtn} 
            onPress={() => onUpdateQuantity(item.id, 1)}
          >
            <Ionicons name="add" size={18} color="#1A1A1A" />
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.removeBtn} onPress={() => onRemove(item.id)}>
          <Ionicons name="trash-outline" size={20} color="#FF3B30" />
        </TouchableOpacity>
      </View>
    </View>
  </View>
);

export const EmptyCart = ({ onBrowse }) => (
  <View style={styles.emptyContainer}>
    <View style={styles.iconCircle}>
      <Ionicons name="cart-outline" size={60} color="#FF3B30" />
    </View>
    <Text style={styles.emptyTitle}>Your cart is empty</Text>
    <Text style={styles.emptySubtitle}>Looks like you haven't added anything yet.</Text>
    
    <TouchableOpacity style={styles.browseBtn} onPress={onBrowse}>
      <Text style={styles.browseText}>Start Shopping</Text>
    </TouchableOpacity>
  </View>
);

export const CartFooter = ({ total, onCheckout }) => (
  <View style={styles.footer}>
    <View style={styles.totalRow}>
      <Text style={styles.totalLabel}>Total</Text>
      <Text style={styles.totalAmount}>{total}</Text>
    </View>
    <TouchableOpacity style={styles.checkoutBtn} onPress={onCheckout}>
      <Text style={styles.checkoutText}>Checkout</Text>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },
  itemImage: {
    width: 90,
    height: 90,
    borderRadius: 15,
  },
  itemImagePlaceholder: {
    width: 90,
    height: 90,
    borderRadius: 15,
    backgroundColor: '#F2F2F7',
  },
  itemInfo: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'space-between',
  },
  itemName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  itemMeta: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 2,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FF3B30',
    marginTop: 4,
  },
  quantityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 5,
  },
  qtyBtn: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A1A1A',
    marginHorizontal: 12,
  },
  removeBtn: {
    width: 35,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    marginVertical: 40,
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
    marginBottom: 10,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#8E8E93',
    textAlign: 'center',
    paddingHorizontal: 40,
    marginBottom: 30,
  },
  browseBtn: {
    backgroundColor: '#1A1A1A',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 15,
  },
  browseText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  footer: {
    backgroundColor: '#fff',
    padding: 25,
    paddingBottom: 40,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  totalLabel: {
    fontSize: 16,
    color: '#8E8E93',
    fontWeight: '600',
  },
  totalAmount: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  checkoutBtn: {
    backgroundColor: '#FF3B30',
    height: 60,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FF3B30',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  checkoutText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  }
});
