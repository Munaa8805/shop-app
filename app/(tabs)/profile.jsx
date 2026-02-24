import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MenuItem, ProfileHeader, StatsSection } from "../../components/profile/ProfileComponents";

import { MOCK_ORDERS } from "../../constants/Orders";
import { useCart } from "../../context/CartContext";

const MENU_ITEMS = [
  { icon: 'person-outline', label: 'Personal Information' },
  { icon: 'receipt-outline', label: 'My Orders' },
  { icon: 'heart-outline', label: 'Wishlist' },
  { icon: 'location-outline', label: 'Shipping Address' },
  { icon: 'card-outline', label: 'Payment Methods' },
  { icon: 'settings-outline', label: 'Settings' },
  { icon: 'help-circle-outline', label: 'Help Center' },
];

export default function Profile() {
  const router = useRouter();
  const { wishlistCount } = useCart();

  const stats = [
    { label: 'Orders', value: MOCK_ORDERS.length.toString() },
    { label: 'Coupons', value: '5' },
    { label: 'Wishlist', value: wishlistCount.toString() },
  ];

  const handleStatPress = (label) => {
    if (label === 'Wishlist') {
      router.push('/profile/wishlist');
    } else if (label === 'Orders') {
      router.push('/profile/orders');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <ProfileHeader 
          name="Alex Johnson" 
          email="alex.j@example.com" 
          onEditPress={() => router.push('/profile/personal')}
        />

        <StatsSection stats={stats} onPressStat={handleStatPress} />

        <View style={styles.menuContainer}>
          {MENU_ITEMS.map((item, index) => (
            <MenuItem 
              key={index}
              icon={item.icon}
              label={item.label}
              onPress={() => {
                if (item.label === 'Personal Information') {
                  router.push('/profile/personal');
                } else if (item.label === 'My Orders') {
                  router.push('/profile/orders');
                } else if (item.label === 'Wishlist') {
                  router.push('/profile/wishlist');
                } else if (item.label === 'Shipping Address') {
                  router.push('/profile/address');
                } else if (item.label === 'Payment Methods') {
                  router.push('/profile/payment');
                } else {
                  console.log(`Pressed ${item.label}`);
                }
              }}
            />
          ))}
        </View>

        <TouchableOpacity 
          style={styles.logoutBtn}
          onPress={() => router.replace('/(auth)/login')}
        >
          <Ionicons name="log-out-outline" size={20} color="#FF3B30" />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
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
    paddingBottom: 120,
  },
  menuContainer: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
    marginHorizontal: 20,
    paddingVertical: 18,
    borderRadius: 15,
    backgroundColor: '#FFF0EF',
  },
  logoutText: {
    marginLeft: 10,
    fontSize: 16,
    fontWeight: '700',
    color: '#FF3B30',
  }
});
