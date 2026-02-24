import { Ionicons } from "@expo/vector-icons";
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export const Header = ({ title, showNotification, onNotificationPress, onMenuPress }) => (
  <View style={styles.header}>
    {onMenuPress ? (
      <TouchableOpacity style={styles.iconBtn} onPress={onMenuPress}>
        <Ionicons name="menu-outline" size={24} color="#333" />
      </TouchableOpacity>
    ) : (
      <View style={{ width: 45 }} />
    )}
    <View style={styles.titleContainer}>
      <Text style={styles.title}>{title}</Text>
    </View>
    {showNotification ? (
      <TouchableOpacity style={styles.iconBtn} onPress={onNotificationPress}>
        <Ionicons name="notifications-outline" size={24} color="#333" />
      </TouchableOpacity>
    ) : (
      <View style={{ width: 45 }} />
    )}
  </View>
);

export const SectionHeader = ({ title, onSeeAll }) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {onSeeAll && (
      <TouchableOpacity onPress={onSeeAll}>
        <Text style={styles.seeAll}>See All</Text>
      </TouchableOpacity>
    )}
  </View>
);

export const SecondaryHeader = ({ title, onBack }) => (
  <View style={styles.secondaryHeader}>
    <TouchableOpacity style={styles.backBtn} onPress={onBack}>
      <Ionicons name="chevron-back" size={24} color="#1A1A1A" />
    </TouchableOpacity>
    <Text style={styles.secondaryTitle}>{title}</Text>
    <View style={{ width: 45 }} />
  </View>
);

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  titleContainer: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  iconBtn: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  seeAll: {
    color: '#FF3B30',
    fontSize: 14,
    fontWeight: '600',
  },
  secondaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#fff',
  },
  backBtn: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
  },
});
