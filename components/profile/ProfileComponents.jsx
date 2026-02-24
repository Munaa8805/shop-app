import { Ionicons } from "@expo/vector-icons";
import React from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export const ProfileHeader = ({ name, email, onEditPress }) => (
  <View style={styles.profileHeader}>
    <View style={styles.avatarContainer}>
      <View style={styles.avatarPlaceholder}>
        <Ionicons name="person" size={40} color="#8E8E93" />
      </View>
      <TouchableOpacity style={styles.editBtn} onPress={onEditPress}>
        <Ionicons name="camera" size={16} color="#fff" />
      </TouchableOpacity>
    </View>
    <Text style={styles.userName}>{name}</Text>
    <Text style={styles.userEmail}>{email}</Text>
  </View>
);

export const StatsSection = ({ stats, onPressStat }) => (
  <View style={styles.statsContainer}>
    {stats.map((stat, index) => (
      <React.Fragment key={index}>
        <TouchableOpacity 
          style={styles.statBox}
          onPress={() => onPressStat && onPressStat(stat.label)}
        >
          <Text style={styles.statValue}>{stat.value}</Text>
          <Text style={styles.statLabel}>{stat.label}</Text>
        </TouchableOpacity>
        {index < stats.length - 1 && <View style={styles.statDivider} />}
      </React.Fragment>
    ))}
  </View>
);

export const MenuItem = ({ icon, label, onPress }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <View style={styles.menuLeft}>
      <View style={styles.menuIconContainer}>
        <Ionicons name={icon} size={20} color="#1A1A1A" />
      </View>
      <Text style={styles.menuLabel}>{label}</Text>
    </View>
    <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
  </TouchableOpacity>
);

export const InputField = ({ label, value, placeholder, onChangeText, icon }) => (
  <View style={styles.inputGroup}>
    <Text style={styles.inputLabel}>{label}</Text>
    <View style={styles.inputWrapper}>
      <Ionicons name={icon} size={20} color="#8E8E93" style={styles.inputIcon} />
      <TextInput 
        style={styles.input}
        value={value}
        placeholder={placeholder}
        onChangeText={onChangeText}
        placeholderTextColor="#C7C7CC"
      />
    </View>
  </View>
);

export const PrimaryButton = ({ label, onPress, style }) => (
  <TouchableOpacity style={[styles.primaryBtn, style]} onPress={onPress}>
    <Text style={styles.primaryBtnText}>{label}</Text>
  </TouchableOpacity>
);

export const PaymentCard = ({ card }) => (
  <View style={[styles.card, { backgroundColor: card.color }]}>
    <View style={styles.cardHeader}>
      <Text style={styles.cardType}>{card.type}</Text>
      {card.isDefault && (
        <View style={styles.defaultBadge}>
          <Text style={styles.defaultText}>DEFAULT</Text>
        </View>
      )}
    </View>
    <Text style={styles.cardNumber}>••••  ••••  ••••  {card.last4}</Text>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      <View>
        <Text style={styles.cardLabel}>CARD HOLDER</Text>
        <Text style={styles.cardValue}>ALEX JOHNSON</Text>
      </View>
      <View>
        <Text style={styles.cardLabel}>EXPIRES</Text>
        <Text style={styles.cardValue}>{card.expiry}</Text>
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  profileHeader: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: '#fff',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 15,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#fff',
  },
  editBtn: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    backgroundColor: '#1A1A1A',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  userName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  userEmail: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 5,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    margin: 20,
    marginTop: -25,
    borderRadius: 25,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 5,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  statLabel: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 4,
    fontWeight: '600',
  },
  statDivider: {
    width: 1,
    height: '60%',
    backgroundColor: '#EFEFEF',
    alignSelf: 'center',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F7',
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  menuLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8E8E93',
    marginBottom: 8,
    marginLeft: 4,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 55,
    borderWidth: 1,
    borderColor: '#F2F2F7',
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#1A1A1A',
    fontWeight: '500',
  },
  primaryBtn: {
    backgroundColor: '#1A1A1A',
    height: 60,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  primaryBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  card: {
    height: 200,
    borderRadius: 25,
    padding: 25,
    marginBottom: 20,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 10,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardType: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '800',
    fontStyle: 'italic',
  },
  defaultBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  defaultText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '800',
  },
  cardNumber: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '600',
    letterSpacing: 2,
    marginVertical: 20,
  },
  cardLabel: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 10,
    fontWeight: '600',
    marginBottom: 4,
  },
  cardValue: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
});
