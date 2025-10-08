// src/components/AuthContext.jsx

import React, { createContext, useContext, useState, useEffect } from 'react';
import { logoutUser } from '../services/api'; // 1. Import the new function

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Initialize state from localStorage (this part is correct and remains the same)
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user');
    try {
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      return null;
    }
  });

  // Effect to update localStorage (this part is correct and remains the same)
  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('role', user.role); 
    } else {
      localStorage.removeItem('user');
      localStorage.removeItem('role');
    }
  }, [user]);

  const login = (userData) => {
    setUser(userData);
  };

  // UPDATED LOGOUT FUNCTION
  const logout = async () => {
    try {
      // First, tell the backend to invalidate its session for this user.
      await logoutUser();
    } finally {
      // Then, always clear the user state from the frontend.
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};