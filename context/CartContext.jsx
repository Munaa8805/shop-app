import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);

  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItemIndex = prevItems.findIndex(item => item.id === product.id);
      
      if (existingItemIndex > -1) {
        const updatedItems = [...prevItems];
        updatedItems[existingItemIndex] = {
          ...updatedItems[existingItemIndex],
          quantity: (updatedItems[existingItemIndex].quantity || 1) + 1
        };
        return updatedItems;
      }
      
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prevItems) => prevItems.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, delta) => {
    setCartItems((prevItems) => {
      return prevItems.map(item => {
        if (item.id === productId) {
          const newQuantity = (item.quantity || 1) + delta;
          return { ...item, quantity: Math.max(1, newQuantity) };
        }
        return item;
      });
    });
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const toggleWishlist = (product) => {
    setWishlistItems((prevItems) => {
      const isExist = prevItems.some(item => item.id === product.id);
      if (isExist) {
        return prevItems.filter(item => item.id !== product.id);
      }
      return [...prevItems, product];
    });
  };

  const isInWishlist = (productId) => {
    return wishlistItems.some(item => item.id === productId);
  };

  const cartTotal = cartItems.reduce((sum, item) => {
    const priceValue = item.price ? parseFloat(item.price.replace('$', '')) : 0;
    return sum + (priceValue * (item.quantity || 1));
  }, 0);

  return (
    <CartContext.Provider value={{ 
      cartItems, 
      wishlistItems,
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      clearCart,
      toggleWishlist,
      isInWishlist,
      total: `$${cartTotal.toFixed(2)}`,
      itemCount: cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0),
      wishlistCount: wishlistItems.length
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
