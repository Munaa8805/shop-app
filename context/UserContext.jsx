import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [address, setAddress] = useState({
    name: 'Home',
    street: '123 Premium Street',
    city: 'Design Valley',
    state: 'CA',
    zipCode: '90210',
    country: 'United States'
  });

  const [paymentMethod, setPaymentMethod] = useState({
    type: 'Mastercard',
    lastFour: '5678',
    expiry: '12/26'
  });

  const updateAddress = (newAddress) => {
    setAddress(newAddress);
  };

  const updatePaymentMethod = (newPayment) => {
    setPaymentMethod(newPayment);
  };

  return (
    <UserContext.Provider value={{ 
      address, 
      paymentMethod, 
      updateAddress, 
      updatePaymentMethod 
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
