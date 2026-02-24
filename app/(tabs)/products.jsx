import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header } from "../../components/common/Headers";
import { ProductCard } from "../../components/common/ProductCard";
import { FilterModal } from "../../components/products/FilterModal";
import { SearchBar } from "../../components/products/ProductsComponents";
import { ALL_PRODUCTS } from "../../constants/Products";

export default function Products() {
  const router = useRouter();
  const params = useLocalSearchParams();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [activeFilters, setActiveFilters] = useState({
    category: params.category || 'All',
    sort: 'Newest'
  });

  useEffect(() => {
    if (params.category) {
      setActiveFilters(prev => ({ ...prev, category: params.category }));
    }
  }, [params.category]);

  const filteredProducts = useMemo(() => {
    let result = ALL_PRODUCTS.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = activeFilters.category === 'All' || 
                            product.category.toLowerCase() === activeFilters.category.toLowerCase();
      
      return matchesSearch && matchesCategory;
    });

    // Apply Sorting
    result = [...result].sort((a, b) => {
      const priceA = parseFloat(a.price.replace('$', ''));
      const priceB = parseFloat(b.price.replace('$', ''));

      switch (activeFilters.sort) {
        case 'Price: Low to High':
          return priceA - priceB;
        case 'Price: High to Low':
          return priceB - priceA;
        case 'Best Rating':
          return parseFloat(b.rating) - parseFloat(a.rating);
        case 'Newest':
        default:
          return b.id.localeCompare(a.id); // Mocked newest by ID
      }
    });

    return result;
  }, [searchQuery, activeFilters]);

  const handleProductPress = (product) => {
    router.push(`/product/${product.id}`);
  };

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="search-outline" size={60} color="#8E8E93" />
      <Text style={styles.emptyTitle}>No products found</Text>
      <Text style={styles.emptySubtitle}>Try adjusting your filters or search</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <Header title="Products" />
        <View style={styles.searchRow}>
          <View style={styles.searchWrapper}>
            <SearchBar 
              value={searchQuery} 
              onChangeText={setSearchQuery} 
            />
          </View>
          <TouchableOpacity 
            style={styles.filterBtn}
            onPress={() => setIsFilterVisible(true)}
          >
            <Ionicons name="options-outline" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={filteredProducts.length > 0 ? styles.columnWrapper : null}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={renderEmpty}
        renderItem={({ item }) => (
          <ProductCard 
            product={item} 
            onPress={handleProductPress} 
          />
        )}
      />

      <FilterModal 
        visible={isFilterVisible}
        onClose={() => setIsFilterVisible(false)}
        initialFilters={activeFilters}
        onApply={setActiveFilters}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  headerContainer: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    zIndex: 10,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  searchWrapper: {
    flex: 1,
    marginRight: 12,
  },
  filterBtn: {
    width: 55,
    height: 55,
    backgroundColor: '#1A1A1A',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#1A1A1A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  listContent: {
    padding: 15,
    paddingBottom: 100,
    flexGrow: 1,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 100,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
    marginTop: 20,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#8E8E93',
    marginTop: 10,
  }
});
