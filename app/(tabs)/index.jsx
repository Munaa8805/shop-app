import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header, SectionHeader } from "../../components/common/Headers";
import { ProductCard } from "../../components/common/ProductCard";
import { SideMenu } from "../../components/common/SideMenu";
import { CategoryFilter, HeroBanner } from "../../components/home/HomeComponents";
import { ALL_PRODUCTS } from "../../constants/Products";

const CATEGORIES = [
  { name: 'All', icon: 'grid-outline' },
  { name: 'Shoes', icon: 'walk-outline' },
  { name: 'Clothing', icon: 'shirt-outline' },
  { name: 'Tech', icon: 'phone-portrait-outline' },
  { name: 'Home', icon: 'home-outline' }
];

export default function Home() {
  const router = useRouter();
  const [isMenuVisible, setIsMenuVisible] = React.useState(false);

  // Filter products for different sections
  const discountedProducts = ALL_PRODUCTS.filter(p => p.oldPrice || p.id.startsWith('10'));
  const featuredProducts = ALL_PRODUCTS.slice(0, 4);

  const handleProductPress = (product) => {
    router.push(`/product/${product.id}`);
  };

  const handleCategorySelect = (category) => {
    router.push({
      pathname: '/products',
      params: { category: category === 'All' ? '' : category }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.headerPadding}>
          <Header 
            title="E-Shop" 
            showNotification 
            onNotificationPress={() => console.log('Notifications')} 
            onMenuPress={() => setIsMenuVisible(true)}
          />
        </View>

        <SideMenu 
          visible={isMenuVisible} 
          onClose={() => setIsMenuVisible(false)} 
        />
        
        <View style={styles.bannerContainer}>
          <HeroBanner onShopNow={() => router.push('/products')} />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeaderPadding}>
            <SectionHeader title="Daily Deals" onSeeAll={() => router.push('/products')} />
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalScrollContent}
          >
            {discountedProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onPress={handleProductPress}
                style={styles.horizontalCard} 
              />
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeaderPadding}>
            <SectionHeader title="Categories" />
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScrollContent}>
            <CategoryFilter 
              categories={CATEGORIES} 
              selectedCategory="All" 
              onSelect={handleCategorySelect} 
            />
          </ScrollView>
        </View>

        <View style={styles.sectionFeatured}>
          <SectionHeader title="Featured Products" onSeeAll={() => router.push('/products')} />
          <View style={styles.productGrid}>
            {featuredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onPress={handleProductPress} 
              />
            ))}
          </View>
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
    paddingVertical: 20,
    paddingBottom: 100,
  },
  headerPadding: {
    paddingHorizontal: 20,
  },
  bannerContainer: {
    paddingHorizontal: 20,
  },
  section: {
    marginBottom: 25,
  },
  sectionHeaderPadding: {
    paddingHorizontal: 20,
  },
  horizontalScrollContent: {
    paddingHorizontal: 20,
  },
  horizontalCard: {
    width: 180,
    marginRight: 15,
    marginBottom: 5,
  },
  sectionFeatured: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  productGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
});
