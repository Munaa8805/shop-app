import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
    Animated,
    Dimensions,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from "react-native";

const { width } = Dimensions.get("window");

const MENU_ITEMS = [
  { icon: "home-outline", label: "Home", route: "/(tabs)" },
  { icon: "grid-outline", label: "Products", route: "/(tabs)/products" },
  { icon: "heart-outline", label: "Wishlist", route: "/profile/wishlist" },
  { icon: "receipt-outline", label: "My Orders", route: "/profile/orders" },
  { icon: "person-outline", label: "Profile", route: "/(tabs)/profile" },
  { icon: "settings-outline", label: "Settings", route: "/(tabs)/profile" },
];

export const SideMenu = ({ visible, onClose }) => {
  const router = useRouter();
  const slideAnim = useRef(new Animated.Value(-width * 0.75)).current;

  useEffect(() => {
    if (visible) {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: -width * 0.75,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  const handleNavigate = (route) => {
    onClose();
    router.push(route);
  };

  return (
    <Modal
      transparent={true}
      visible={visible}
      animationType="none"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <TouchableWithoutFeedback onPress={onClose}>
          <View style={styles.backdrop} />
        </TouchableWithoutFeedback>

        <Animated.View
          style={[
            styles.menuContainer,
            { transform: [{ translateX: slideAnim }] },
          ]}
        >
          <View style={styles.header}>
            <View style={styles.logoCircle}>
              <Ionicons name="cart" size={30} color="#FF3B30" />
            </View>
            <View>
              <Text style={styles.brandName}>E-Shop</Text>
              <Text style={styles.tagline}>Premium Store</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.itemsContainer}>
            {MENU_ITEMS.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.menuItem}
                onPress={() => handleNavigate(item.route)}
              >
                <View style={styles.iconContainer}>
                  <Ionicons name={item.icon} size={22} color="#1A1A1A" />
                </View>
                <Text style={styles.menuLabel}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.footer}>
            <TouchableOpacity 
              style={styles.logoutBtn}
              onPress={() => {
                onClose();
                router.replace('/(auth)/login');
              }}
            >
              <Ionicons name="log-out-outline" size={20} color="#FF3B30" />
              <Text style={styles.logoutText}>Sign Out</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    flexDirection: "row",
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  menuContainer: {
    width: width * 0.75,
    backgroundColor: "#fff",
    height: "100%",
    paddingTop: 60,
    shadowColor: "#000",
    shadowOffset: { width: 5, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 25,
    marginBottom: 30,
  },
  logoCircle: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: "#FFF0EF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  brandName: {
    fontSize: 20,
    fontWeight: "800",
    color: "#1A1A1A",
  },
  tagline: {
    fontSize: 12,
    color: "#8E8E93",
    fontWeight: "600",
  },
  divider: {
    height: 1,
    backgroundColor: "#F2F2F7",
    marginHorizontal: 25,
    marginBottom: 20,
  },
  itemsContainer: {
    flex: 1,
    paddingHorizontal: 15,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderRadius: 15,
    marginBottom: 5,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#F8F9FA",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  menuLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1A1A1A",
  },
  footer: {
    padding: 25,
    borderTopWidth: 1,
    borderTopColor: "#F2F2F7",
  },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
  },
  logoutText: {
    marginLeft: 10,
    fontSize: 16,
    fontWeight: "700",
    color: "#FF3B30",
  },
});
