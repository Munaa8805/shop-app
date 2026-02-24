import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export const OrderItem = ({ order, onPress }) => (
  <TouchableOpacity style={styles.orderCard} onPress={onPress}>
    <View style={styles.orderHeader}>
      <View>
        <Text style={styles.orderNumber}>Order #{order.id}</Text>
        <Text style={styles.orderDate}>{order.date}</Text>
      </View>
      <View style={[styles.statusBadge, { backgroundColor: getStatusColor(order.status) + '20' }]}>
        <Text style={[styles.statusText, { color: getStatusColor(order.status) }]}>{order.status}</Text>
      </View>
    </View>
    
    <View style={styles.divider} />
    
    <View style={styles.orderFooter}>
      <Text style={styles.itemCount}>{order.itemCount} items</Text>
      <View style={styles.priceRow}>
        <Text style={styles.totalLabel}>Total: </Text>
        <Text style={styles.totalAmount}>{order.total}</Text>
      </View>
    </View>
  </TouchableOpacity>
);

const getStatusColor = (status) => {
  switch (status.toLowerCase()) {
    case 'delivered': return '#34C759';
    case 'processing': return '#FF9500';
    case 'shipped': return '#007AFF';
    case 'cancelled': return '#FF3B30';
    default: return '#8E8E93';
  }
};

const styles = StyleSheet.create({
  orderCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  orderNumber: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  orderDate: {
    fontSize: 13,
    color: '#8E8E93',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  divider: {
    height: 1,
    backgroundColor: '#F2F2F7',
    marginBottom: 15,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemCount: {
    fontSize: 14,
    color: '#8E8E93',
    fontWeight: '500',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 14,
    color: '#8E8E93',
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1A1A1A',
  },
});
