import { Ionicons } from "@expo/vector-icons";
import React, { useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const CATEGORIES = ['All', 'Shoes', 'Clothing', 'Tech', 'Home'];
const SORT_OPTIONS = ['Newest', 'Price: Low to High', 'Price: High to Low', 'Best Rating'];

export const FilterModal = ({ visible, onClose, onApply, initialFilters }) => {
  const [selectedCategory, setSelectedCategory] = useState(initialFilters.category || 'All');
  const [selectedSort, setSelectedSort] = useState(initialFilters.sort || 'Newest');

  const handleApply = () => {
    onApply({ category: selectedCategory, sort: selectedSort });
    onClose();
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Filters</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color="#1A1A1A" />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Category</Text>
              <View style={styles.optionsContainer}>
                {CATEGORIES.map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    style={[
                      styles.optionPill,
                      selectedCategory === cat && styles.optionPillActive
                    ]}
                    onPress={() => setSelectedCategory(cat)}
                  >
                    <Text style={[
                      styles.optionText,
                      selectedCategory === cat && styles.optionTextActive
                    ]}>{cat}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Sort By</Text>
              <View style={styles.optionsContainer}>
                {SORT_OPTIONS.map((sort) => (
                  <TouchableOpacity
                    key={sort}
                    style={[
                      styles.optionPill,
                      selectedSort === sort && styles.optionPillActive
                    ]}
                    onPress={() => setSelectedSort(sort)}
                  >
                    <Text style={[
                      styles.optionText,
                      selectedSort === sort && styles.optionTextActive
                    ]}>{sort}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </ScrollView>

          <View style={styles.modalFooter}>
            <TouchableOpacity style={styles.resetBtn} onPress={() => {
              setSelectedCategory('All');
              setSelectedSort('Newest');
            }}>
              <Text style={styles.resetText}>Reset</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.applyBtn} onPress={handleApply}>
              <Text style={styles.applyText}>Apply Filters</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 25,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 15,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  optionPill: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#F8F9FA',
    marginRight: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#F2F2F7',
  },
  optionPillActive: {
    backgroundColor: '#1A1A1A',
    borderColor: '#1A1A1A',
  },
  optionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8E8E93',
  },
  optionTextActive: {
    color: '#fff',
  },
  modalFooter: {
    flexDirection: 'row',
    marginTop: 20,
    paddingBottom: 20,
  },
  resetBtn: {
    flex: 1,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#F2F2F7',
  },
  resetText: {
    color: '#8E8E93',
    fontWeight: '700',
  },
  applyBtn: {
    flex: 2,
    height: 55,
    backgroundColor: '#1A1A1A',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  applyText: {
    color: '#fff',
    fontWeight: '700',
  },
});
