import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('cyngatha_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Mock validation
    if (!email || !password) {
      throw new Error('Email and password are required');
    }

    const mockUser = {
      id: '1',
      email,
      name: email.split('@')[0],
      createdAt: new Date().toISOString()
    };

    setUser(mockUser);
    localStorage.setItem('cyngatha_user', JSON.stringify(mockUser));
    return mockUser;
  };

  const signup = async (email, password, name) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Mock validation
    if (!email || !password || !name) {
      throw new Error('All fields are required');
    }

    const mockUser = {
      id: Date.now().toString(),
      email,
      name,
      createdAt: new Date().toISOString()
    };

    setUser(mockUser);
    localStorage.setItem('cyngatha_user', JSON.stringify(mockUser));
    return mockUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('cyngatha_user');
  };

  const updateUser = (updates) => {
    setUser((currentUser) => {
      const updatedUser = { ...currentUser, ...updates };
      localStorage.setItem('cyngatha_user', JSON.stringify(updatedUser));
      return updatedUser;
    });
  };

  const value = {
    user,
    login,
    signup,
    logout,
    updateUser,
    isAuthenticated: !!user,
    loading
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
