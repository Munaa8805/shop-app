import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export const ColorSelector = ({ colors, selectedColor, onSelect }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Select Color</Text>
    <View style={styles.row}>
      {colors.map((color, i) => (
        <TouchableOpacity 
          key={i} 
          style={[
            styles.colorOption, 
            { backgroundColor: color }, 
            selectedColor === color && styles.colorOptionSelected
          ]} 
          onPress={() => onSelect(color)}
        />
      ))}
    </View>
  </View>
);

export const SizeSelector = ({ sizes, selectedSize, onSelect }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Select Size</Text>
    <View style={styles.row}>
      {sizes.map((size) => (
        <TouchableOpacity 
          key={size} 
          style={[styles.sizeOption, selectedSize === size && styles.sizeOptionSelected]}
          onPress={() => onSelect(size)}
        >
          <Text style={[styles.sizeText, selectedSize === size && styles.sizeTextSelected]}>{size}</Text>
        </TouchableOpacity>
      ))}
    </View>
  </View>
);

const styles = StyleSheet.create({
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 15,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  colorOption: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 15,
    borderWidth: 3,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  colorOptionSelected: {
    borderColor: '#FF3B30',
  },
  sizeOption: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#F2F2F7',
  },
  sizeOptionSelected: {
    backgroundColor: '#1A1A1A',
    borderColor: '#1A1A1A',
  },
  sizeText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  sizeTextSelected: {
    color: '#fff',
  },
});
