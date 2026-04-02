import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [selectedIds, setSelectedIds] = useState([]);
  const [cart, setCart] = useState([]);

  // Load from local storage
  useEffect(() => {
    const savedCart = localStorage.getItem('ecommerce_cart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        setCart(parsedCart);
        // Initially select all items in the cart
        setSelectedIds(parsedCart.map(item => item.product.id));
      } catch (e) { }
    }
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem('ecommerce_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      // Select new item by default
      setSelectedIds(prevIds => [...prevIds, product.id]);
      return [...prev, { product, quantity }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    setSelectedIds((prev) => prev.filter((id) => id !== productId));
  };

  const toggleSelection = (productId) => {
    setSelectedIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const selectAll = () => {
    setSelectedIds(cart.map((item) => item.product.id));
  };

  const deselectAll = () => {
    setSelectedIds([]);
  };

  const isAllSelected = cart.length > 0 && selectedIds.length === cart.length;

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    // Force immediate empty state
    setCart([]);
    setSelectedIds([]);
    // Direct sync to storage for robustness
    localStorage.setItem('ecommerce_cart', JSON.stringify([]));
  };

  // Only count selected items for totals
  const totalItems = cart.reduce(
    (sum, item) => (selectedIds.includes(item.product.id) ? sum + item.quantity : sum),
    0
  );
  
  const totalPrice = cart.reduce(
    (sum, item) => (selectedIds.includes(item.product.id) ? sum + item.product.price * item.quantity : sum),
    0
  );

  const value = {
    cart,
    selectedIds,
    toggleSelection,
    selectAll,
    deselectAll,
    isAllSelected,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
