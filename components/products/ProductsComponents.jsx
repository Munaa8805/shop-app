import { Ionicons } from "@expo/vector-icons";
import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

export const SearchBar = ({ value, onChangeText, placeholder = "Search products..." }) => (
  <View style={styles.searchContainer}>
    <Ionicons name="search-outline" size={20} color="#8E8E93" style={styles.searchIcon} />
    <TextInput 
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder} 
      style={styles.searchInput}
      placeholderTextColor="#8E8E93"
    />
  </View>
);

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 50,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#1A1A1A',
  },
});
