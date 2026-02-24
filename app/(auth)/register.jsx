import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { InputField, PrimaryButton } from "../../components/profile/ProfileComponents";

export default function Register() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    // Mock registration logic
    router.replace("/(tabs)");
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={24} color="#1A1A1A" />
          </TouchableOpacity>

          <View style={styles.header}>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Start your premium shopping experience today</Text>
          </View>

          <View style={styles.form}>
            <InputField 
              label="Full Name"
              placeholder="Enter your full name"
              value={name}
              icon="person-outline"
              onChangeText={setName}
            />
            <InputField 
              label="Email Address"
              placeholder="Enter your email"
              value={email}
              icon="mail-outline"
              onChangeText={setEmail}
            />
            <InputField 
              label="Password"
              placeholder="Create a strong password"
              value={password}
              icon="lock-closed-outline"
              onChangeText={setPassword}
            />
            
            <View style={styles.termsRow}>
              <Text style={styles.termsText}>
                By signing up, you agree to our 
                <Text style={styles.termsLink}> Terms of Service</Text> and 
                <Text style={styles.termsLink}> Privacy Policy</Text>
              </Text>
            </View>

            <PrimaryButton 
              label="Sign Up" 
              onPress={handleRegister} 
              style={styles.signUpBtn}
            />
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => router.back()}>
              <Text style={styles.linkText}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  backBtn: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: "#F8F9FA",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },
  scrollContent: {
    padding: 30,
    paddingTop: 20,
  },
  header: {
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#1A1A1A",
  },
  subtitle: {
    fontSize: 16,
    color: "#8E8E93",
    marginTop: 10,
    lineHeight: 24,
  },
  form: {
    marginBottom: 30,
  },
  termsRow: {
    marginBottom: 30,
    paddingHorizontal: 5,
  },
  termsText: {
    fontSize: 13,
    color: "#8E8E93",
    lineHeight: 20,
    textAlign: "center",
  },
  termsLink: {
    color: "#FF3B30",
    fontWeight: "600",
  },
  signUpBtn: {
    height: 60,
    borderRadius: 20,
    backgroundColor: "#1A1A1A",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    paddingBottom: 20,
  },
  footerText: {
    color: "#8E8E93",
    fontSize: 15,
  },
  linkText: {
    color: "#FF3B30",
    fontWeight: "700",
    fontSize: 15,
  },
});
