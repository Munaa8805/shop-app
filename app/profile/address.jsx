import { useRouter } from "expo-router";
import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SecondaryHeader } from "../../components/common/Headers";
import { InputField, PrimaryButton } from "../../components/profile/ProfileComponents";
import { useUser } from "../../context/UserContext";

export default function ShippingAddress() {
  const router = useRouter();
  const { address, updateAddress } = useUser();
  
  const [formData, setFormData] = useState({
    name: address.name,
    address: address.street,
    city: address.city,
    state: address.state,
    zipCode: address.zipCode,
    country: address.country
  });

  const handleSave = () => {
    updateAddress({
      name: formData.name,
      street: formData.address,
      city: formData.city,
      state: formData.state,
      zipCode: formData.zipCode,
      country: formData.country
    });
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <SecondaryHeader title="Shipping Address" onBack={() => router.back()} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.formContainer}>
          <InputField 
            label="Address Title (e.g. Home, Office)"
            value={formData.name}
            icon="bookmark-outline"
            onChangeText={(text) => setFormData({...formData, name: text})}
          />
          <InputField 
            label="Street Address"
            value={formData.address}
            icon="location-outline"
            onChangeText={(text) => setFormData({...formData, address: text})}
          />
          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 10 }}>
              <InputField 
                label="City"
                value={formData.city}
                icon="business-outline"
                onChangeText={(text) => setFormData({...formData, city: text})}
              />
            </View>
            <View style={{ flex: 1, marginLeft: 10 }}>
              <InputField 
                label="State"
                value={formData.state}
                icon="map-outline"
                onChangeText={(text) => setFormData({...formData, state: text})}
              />
            </View>
          </View>
          <InputField 
            label="ZIP Code"
            value={formData.zipCode}
            icon="mail-unread-outline"
            onChangeText={(text) => setFormData({...formData, zipCode: text})}
          />
          <InputField 
            label="Country"
            value={formData.country}
            icon="earth-outline"
            onChangeText={(text) => setFormData({...formData, country: text})}
          />
        </View>

        <PrimaryButton label="Save Address" onPress={handleSave} />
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
  formContainer: {
    backgroundColor: '#fff',
    borderRadius: 25,
    padding: 20,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
  },
});
