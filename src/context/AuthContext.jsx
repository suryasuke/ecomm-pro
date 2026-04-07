import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const API_URL = 'http://localhost:5000/api';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('ecommerce_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error('Failed to parse stored user', e);
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
        localStorage.setItem('ecommerce_user', JSON.stringify(userData));
        return userData;
      } else {
        const error = await response.json();
        throw new Error(error.message || 'Invalid email or password');
      }
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const register = async (name, email, password) => {
    try {
      const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });

      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
        localStorage.setItem('ecommerce_user', JSON.stringify(userData));
        return userData;
      } else {
        const error = await response.json();
        throw new Error(error.message || 'Failed to register');
      }
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ecommerce_user');
  };

  const addPaymentMethod = (method) => {
    const newMethod = {
      ...method,
      id: Date.now(),
      type: 'Visa'
    };
    const updatedUser = {
      ...user,
      paymentMethods: [...(user.paymentMethods || []), newMethod]
    };
    setUser(updatedUser);
    localStorage.setItem('ecommerce_user', JSON.stringify(updatedUser));
  };

  const removePaymentMethod = (id) => {
    const updatedUser = {
      ...user,
      paymentMethods: (user.paymentMethods || []).filter(m => m.id !== id)
    };
    setUser(updatedUser);
    localStorage.setItem('ecommerce_user', JSON.stringify(updatedUser));
  };

  const updateProfile = async (updates) => {
    try {
      const response = await fetch(`${API_URL}/profile/update`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: user.email, ...updates })
      });

      if (response.ok) {
        const updatedUser = await response.json();
        setUser(updatedUser);
        localStorage.setItem('ecommerce_user', JSON.stringify(updatedUser));
        return updatedUser;
      } else {
        const error = await response.json();
        throw new Error(error.message || 'Failed to update profile');
      }
    } catch (error) {
      console.error('Update profile error:', error);
      throw error;
    }
  };

  const value = {
    user,
    setUser, // Exporting setUser for direct updates (like image upload)
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    loading,
    login,
    register,
    logout,
    updateProfile,
    addPaymentMethod,
    removePaymentMethod
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
