import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

const BANNERS = [
  {
    id: 1,
    title: 'Summer Sale',
    discount: 'Up to 50% Off',
    image: require('../../assets/images/banner_1.png'),
    color: '#FF3B30'
  },
  {
    id: 2,
    title: 'Future Tech',
    discount: 'Sleek Gadgets',
    image: require('../../assets/images/banner_2.png'),
    color: '#007AFF'
  },
  {
    id: 3,
    title: 'Luxury Home',
    discount: 'Premium Decor',
    image: require('../../assets/images/banner_3.png'),
    color: '#5856D6'
  }
];

export const HeroBanner = ({ onShopNow }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const timer = setInterval(() => {
      // Fade out
      Animated.timing(fadeAnim, {
        toValue: 0.5,
        duration: 500,
        useNativeDriver: true,
      }).start(() => {
        // Change index
        setCurrentIndex((prevIndex) => (prevIndex + 1) % BANNERS.length);
        // Fade in
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }).start();
      });
    }, 2000);

    return () => clearInterval(timer);
  }, [fadeAnim]);

  const currentBanner = BANNERS[currentIndex];

  return (
    <Animated.View style={[styles.heroCard, { backgroundColor: currentBanner.color, opacity: fadeAnim }]}>
      <Image 
        source={currentBanner.image} 
        style={styles.bannerImage}
        resizeMode="cover"
      />
      <View style={styles.overlay} />
      <View style={styles.content}>
        <Text style={styles.heroTitle}>{currentBanner.title}</Text>
        <Text style={styles.heroDiscount}>{currentBanner.discount}</Text>
        <TouchableOpacity style={styles.shopNowBtn} onPress={onShopNow}>
          <Text style={styles.shopNowText}>Shop Now</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.pagination}>
        {BANNERS.map((_, i) => (
          <View 
            key={i} 
            style={[
              styles.dot, 
              currentIndex === i && styles.dotActive
            ]} 
          />
        ))}
      </View>
    </Animated.View>
  );
};

export const CategoryFilter = ({ categories, selectedCategory, onSelect }) => (
  <View style={styles.container}>
    {categories.map((cat) => (
      <TouchableOpacity 
        key={cat.name} 
        style={[styles.categoryCard, selectedCategory === cat.name && styles.categoryCardActive]}
        onPress={() => onSelect(cat.name)}
      >
        <Ionicons 
          name={cat.icon} 
          size={18} 
          color={selectedCategory === cat.name ? "#fff" : "#1A1A1A"} 
          style={styles.categoryIcon}
        />
        <Text style={[styles.categoryText, selectedCategory === cat.name && styles.categoryTextActive]}>
          {cat.name}
        </Text>
      </TouchableOpacity>
    ))}
  </View>
);

const styles = StyleSheet.create({
  heroCard: {
    height: 200,
    borderRadius: 25,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    marginBottom: 25,
    position: 'relative',
  },
  bannerImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  content: {
    flex: 1,
    padding: 25,
    justifyContent: 'center',
    zIndex: 2,
  },
  heroTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  heroDiscount: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '800',
    marginVertical: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  shopNowBtn: {
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignSelf: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  shopNowText: {
    color: '#FF3B30',
    fontWeight: '700',
  },
  pagination: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 15,
    right: 25,
    zIndex: 3,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.4)',
    marginLeft: 6,
  },
  dotActive: {
    width: 20,
    backgroundColor: '#fff',
  },
  container: {
    flexDirection: 'row',
  },
  categoryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderRadius: 15,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#F2F2F7',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  categoryIcon: {
    marginRight: 8,
  },
  categoryCardActive: {
    backgroundColor: '#1A1A1A',
    borderColor: '#1A1A1A',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8E8E93',
  },
  categoryTextActive: {
    color: '#fff',
  },
});
