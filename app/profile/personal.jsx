import { useRouter } from "expo-router";
import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SecondaryHeader } from "../../components/common/Headers";
import { InputField, PrimaryButton } from "../../components/profile/ProfileComponents";

export default function PersonalInformation() {
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    fullName: 'Alex Johnson',
    email: 'alex.j@example.com',
    phone: '+1 234 567 890',
    location: 'New York, USA',
    birthDate: '1995-08-15'
  });

  return (
    <SafeAreaView style={styles.container}>
      <SecondaryHeader title="Personal Information" onBack={() => router.back()} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.formContainer}>
          <InputField 
            label="Full Name"
            value={formData.fullName}
            icon="person-outline"
            onChangeText={(text) => setFormData({...formData, fullName: text})}
          />
          <InputField 
            label="Email Address"
            value={formData.email}
            icon="mail-outline"
            onChangeText={(text) => setFormData({...formData, email: text})}
          />
          <InputField 
            label="Phone Number"
            value={formData.phone}
            icon="call-outline"
            onChangeText={(text) => setFormData({...formData, phone: text})}
          />
          <InputField 
            label="Location"
            value={formData.location}
            icon="location-outline"
            onChangeText={(text) => setFormData({...formData, location: text})}
          />
          <InputField 
            label="Date of Birth"
            value={formData.birthDate}
            icon="calendar-outline"
            onChangeText={(text) => setFormData({...formData, birthDate: text})}
          />
        </View>

        <PrimaryButton label="Save Changes" onPress={() => router.back()} />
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
});
