import React, { createContext, useContext, useState, useEffect } from 'react';

const AdminContext = createContext();

export const useAdmin = () => useContext(AdminContext);

const API_URL = 'http://localhost:5000/api';

export const AdminProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all data from Backend
  const refreshData = async () => {
    setLoading(true);
    try {
      const [prodRes, userRes] = await Promise.all([
        fetch(`${API_URL}/products`),
        fetch(`${API_URL}/users`)
      ]);
      const prods = await prodRes.json();
      const usrs = await userRes.json();
      setProducts(prods);
      setUsers(usrs);
    } catch (error) {
      console.error('Failed to fetch data from server', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  // --- Product Methods ---
  const addProduct = async (product) => {
    try {
      const response = await fetch(`${API_URL}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product)
      });
      if (response.ok) {
        const newProd = await response.json();
        setProducts(prev => [newProd, ...prev]);
        return true;
      }
    } catch (error) {
      console.error('Error adding product', error);
    }
    return false;
  };

  const updateProduct = async (id, updatedData) => {
    try {
      const response = await fetch(`${API_URL}/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData)
      });
      if (response.ok) {
        const updatedProduct = await response.json();
        setProducts(prev => prev.map(p => p.id === id ? updatedProduct : p));
        return true;
      }
    } catch (error) {
      console.error('Error updating product', error);
    }
    return false;
  };

  const deleteProduct = async (id) => {
    try {
      const response = await fetch(`${API_URL}/products/${id}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        setProducts(prev => prev.filter(p => p.id !== id));
        return true;
      }
    } catch (error) {
      console.error('Error deleting product', error);
    }
    return false;
  };

  // --- User Methods ---
  const addUser = async (user) => {
    try {
      const response = await fetch(`${API_URL}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user)
      });
      if (response.ok) {
        const newUser = await response.json();
        setUsers(prev => [newUser, ...prev]);
        return true;
      }
    } catch (error) {
      console.error('Error adding user', error);
    }
    return false;
  };

  const updateUser = async (id, updatedData) => {
    try {
      const response = await fetch(`${API_URL}/users/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData)
      });
      if (response.ok) {
        const updatedUser = await response.json();
        setUsers(prev => prev.map(u => u.id === id ? updatedUser : u));
        return true;
      }
    } catch (error) {
      console.error('Error updating user', error);
    }
    return false;
  };

  const deleteUser = async (id) => {
    try {
      const response = await fetch(`${API_URL}/users/${id}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        setUsers(prev => prev.filter(u => u.id !== id));
        return true;
      }
    } catch (error) {
      console.error('Error deleting user', error);
    }
    return false;
  };

  const resetData = () => {
    // In full-stack, we could have a reset endpoint, but for now just reload
    window.location.reload();
  };

  return (
    <AdminContext.Provider value={{
      products,
      addProduct,
      updateProduct,
      deleteProduct,
      users,
      addUser,
      updateUser,
      deleteUser,
      resetData,
      loading,
      refreshData
    }}>
      {children}
    </AdminContext.Provider>
  );
};
