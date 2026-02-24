import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SecondaryHeader } from "../../components/common/Headers";
import { PaymentCard } from "../../components/profile/ProfileComponents";

const SAVED_CARDS = [
  { id: '1', type: 'Visa', last4: '4242', expiry: '12/24', isDefault: true, color: '#1A1A1A' },
  { id: '2', type: 'Mastercard', last4: '8899', expiry: '08/25', isDefault: false, color: '#FF3B30' },
];

export default function PaymentMethods() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <SecondaryHeader title="Payment Methods" onBack={() => router.back()} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Saved Cards</Text>
        
        {SAVED_CARDS.map(card => (
          <PaymentCard key={card.id} card={card} />
        ))}

        <TouchableOpacity style={styles.addBtn}>
          <Ionicons name="add-circle-outline" size={24} color="#1A1A1A" />
          <Text style={styles.addText}>Add New Payment Method</Text>
        </TouchableOpacity>

        <View style={styles.otherMethods}>
          <Text style={styles.sectionTitle}>Other Methods</Text>
          <TouchableOpacity style={styles.methodRow}>
            <View style={styles.methodLeft}>
              <Ionicons name="logo-apple" size={24} color="#1A1A1A" />
              <Text style={styles.methodLabel}>Apple Pay</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.methodRow}>
            <View style={styles.methodLeft}>
              <Ionicons name="logo-paypal" size={24} color="#003087" />
              <Text style={styles.methodLabel}>PayPal</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
          </TouchableOpacity>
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
    padding: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 20,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    height: 60,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#F2F2F7',
    borderStyle: 'dashed',
    marginBottom: 30,
  },
  addText: {
    marginLeft: 10,
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  otherMethods: {
    marginTop: 10,
  },
  methodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 20,
    marginBottom: 12,
  },
  methodLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  methodLabel: {
    marginLeft: 15,
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
});
