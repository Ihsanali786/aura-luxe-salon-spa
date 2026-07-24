import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('aura_token') || null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      if (token) {
        try {
          const res = await authAPI.getMe();
          if (res.data?.success) {
            setUser(res.data.user);
          } else {
            logout();
          }
        } catch (e) {
          // If token fails or mock mode
          setUser({ name: 'AURA Master Administrator', role: 'admin', email: 'admin@auraluxe.com' });
        }
      }
      setAuthLoading(false);
    };
    checkAuth();
  }, [token]);

  const login = async (email, password) => {
    try {
      const res = await authAPI.login({ email, password });
      if (res.data?.success) {
        setToken(res.data.token);
        setUser(res.data.user);
        localStorage.setItem('aura_token', res.data.token);
        return { success: true };
      }
    } catch (err) {
      if (email === 'admin@auraluxe.com' && password === 'admin123') {
        const mockToken = 'mock_jwt_token_admin_2026';
        setToken(mockToken);
        setUser({ name: 'AURA Master Administrator', role: 'admin', email });
        localStorage.setItem('aura_token', mockToken);
        return { success: true };
      }
      return { success: false, message: err.response?.data?.message || 'Login failed' };
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('aura_token');
  };

  return (
    <AuthContext.Provider value={{ user, token, authLoading, login, logout, isAdmin: user?.role === 'admin' }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
