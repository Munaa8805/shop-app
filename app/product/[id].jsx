import { Ionicons } from "@expo/vector-icons";
import * as Haptics from 'expo-haptics';
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import { Image, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ColorSelector, SizeSelector } from "../../components/product-detail/DetailComponents";
import { ALL_PRODUCTS } from "../../constants/Products";
import { useCart } from "../../context/CartContext";

export default function ProductDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  const product = useMemo(() => {
    const found = ALL_PRODUCTS.find(p => p.id === id);
    return found || ALL_PRODUCTS[0];
  }, [id]);

  const [activeImage, setActiveImage] = useState(product.image);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);

  // Update active image if product changes (e.g. navigation)
  useEffect(() => {
    setActiveImage(product.image);
    setSelectedColor(product.colors[0]);
    setSelectedSize(product.sizes[0]);
  }, [product]);

  const handleAddToCart = () => {
    if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    addToCart({ ...product, selectedColor, selectedSize });
  };

  const handleWishlist = () => {
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    toggleWishlist(product);
  };

  const isFavorite = isInWishlist(product.id);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconBtn} onPress={handleWishlist}>
          <Ionicons 
            name={isFavorite ? "heart" : "heart-outline"} 
            size={24} 
            color={isFavorite ? "#FF3B30" : "#1A1A1A"} 
          />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.imageSection}>
          <Image 
            source={activeImage} 
            style={styles.mainImage}
            resizeMode="contain"
          />
          
          {product.images && product.images.length > 1 && (
            <View style={styles.thumbnailContainer}>
              <ScrollView 
                horizontal 
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.thumbnailList}
              >
                {product.images.map((img, index) => (
                  <TouchableOpacity 
                    key={index}
                    style={[
                      styles.thumbnailWrapper,
                      activeImage === img && styles.thumbnailActive
                    ]}
                    onPress={() => {
                        setActiveImage(img);
                        if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    }}
                  >
                    <Image source={img} style={styles.thumbnail} />
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          )}
        </View>

        <View style={styles.detailsContainer}>
          <View style={styles.titleRow}>
            <View style={{ flex: 1, marginRight: 10 }}>
              <Text style={styles.categoryLabel}>{product.category}</Text>
              <Text style={styles.nameLabel}>{product.name}</Text>
            </View>
            <Text style={styles.priceLabel}>{product.price}</Text>
          </View>

          <View style={styles.ratingRow}>
            <Ionicons name="star" size={16} color="#FFD700" />
            <Text style={styles.ratingText}>{product.rating} ({product.reviews} Reviews)</Text>
          </View>

          <View style={styles.infoSection}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.descriptionText}>{product.description}</Text>
          </View>

          <ColorSelector 
            colors={product.colors} 
            selectedColor={selectedColor} 
            onSelect={setSelectedColor} 
          />

          <SizeSelector 
            sizes={product.sizes} 
            selectedSize={selectedSize} 
            onSelect={setSelectedSize} 
          />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.addToCartBtn} onPress={handleAddToCart}>
          <Ionicons name="cart" size={20} color="#fff" style={styles.cartIcon} />
          <Text style={styles.addToCartText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
    zIndex: 10,
  },
  iconBtn: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  imageSection: {
    height: 450,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    backgroundColor: '#F2F2F7',
  },
  mainImage: {
    width: '90%',
    height: '80%',
  },
  thumbnailContainer: {
    position: 'absolute',
    bottom: 40, // Match the overlap of detailsContainer
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255,255,255,0.7)',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  thumbnailList: {
    alignItems: 'center',
  },
  thumbnailWrapper: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: '#fff',
    marginRight: 12,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  thumbnailActive: {
    borderColor: '#FF3B30',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  detailsContainer: {
    padding: 25,
    backgroundColor: '#fff',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    marginTop: -40,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  categoryLabel: {
    fontSize: 14,
    color: '#8E8E93',
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 5,
  },
  nameLabel: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  priceLabel: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FF3B30',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  ratingText: {
    fontSize: 14,
    color: '#8E8E93',
    fontWeight: '600',
    marginLeft: 5,
  },
  infoSection: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 15,
  },
  descriptionText: {
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: 25,
    paddingBottom: Platform.OS === 'ios' ? 40 : 25,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#F2F2F7',
  },
  addToCartBtn: {
    backgroundColor: '#FF3B30',
    height: 60,
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FF3B30',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  cartIcon: {
    marginRight: 10,
  },
  addToCartText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  }
});
