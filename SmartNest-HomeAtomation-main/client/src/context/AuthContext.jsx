import React, { createContext, useState, useEffect, useContext } from 'react';
import API from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [adminToken, setAdminToken] = useState(null);

  const [user, setUser] = useState(null);
  const [userToken, setUserToken] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedAdminToken = localStorage.getItem('smartnest_admin_token');
    const storedAdmin = localStorage.getItem('smartnest_admin');
    const storedUserToken = localStorage.getItem('smartnest_user_token');
    const storedUser = localStorage.getItem('smartnest_user');
    
    if (storedAdminToken && storedAdmin) {
      setAdminToken(storedAdminToken);
      setAdmin(JSON.parse(storedAdmin));
    }
    
    if (storedUserToken && storedUser) {
      setUserToken(storedUserToken);
      setUser(JSON.parse(storedUser));
    }

    // Keep compatibility for API client interceptor which looks for smartnest_token
    // In our api.js interceptor: const token = localStorage.getItem('smartnest_token');
    // We should make sure localStorage.getItem('smartnest_token') returns admin token or user token as a fallback.
    setLoading(false);
  }, []);

  const loginAdmin = async (email, password) => {
    try {
      const response = await API.post('/auth/login', { email, password });
      const { token, admin: adminData } = response.data;
      
      localStorage.setItem('smartnest_admin_token', token);
      localStorage.setItem('smartnest_admin', JSON.stringify(adminData));
      
      // Also write to generic token for API interceptor
      localStorage.setItem('smartnest_token', token);
      
      setAdminToken(token);
      setAdmin(adminData);
      return { success: true };
    } catch (error) {
      console.error('Admin login error:', error);
      const errorMsg = error.response?.data?.message || 'Login failed';
      return { success: false, message: errorMsg };
    }
  };

  const logoutAdmin = () => {
    localStorage.removeItem('smartnest_admin_token');
    localStorage.removeItem('smartnest_admin');
    localStorage.removeItem('smartnest_token');
    setAdminToken(null);
    setAdmin(null);
  };

  const loginCustomer = async (email, password) => {
    try {
      const response = await API.post('/auth/customer-login', { email, password });
      const { token, user: userData } = response.data;
      
      localStorage.setItem('smartnest_user_token', token);
      localStorage.setItem('smartnest_user', JSON.stringify(userData));
      
      // Also write to generic token for API interceptor
      localStorage.setItem('smartnest_token', token);
      
      setUserToken(token);
      setUser(userData);
      return { success: true };
    } catch (error) {
      console.error('Customer login error:', error);
      const errorMsg = error.response?.data?.message || 'Login failed';
      return { success: false, message: errorMsg };
    }
  };

  const registerCustomer = async (name, email, phone, password) => {
    try {
      const response = await API.post('/auth/register', { name, email, phone, password });
      const { token, user: userData } = response.data;
      
      localStorage.setItem('smartnest_user_token', token);
      localStorage.setItem('smartnest_user', JSON.stringify(userData));
      
      // Also write to generic token for API interceptor
      localStorage.setItem('smartnest_token', token);
      
      setUserToken(token);
      setUser(userData);
      return { success: true };
    } catch (error) {
      console.error('Customer registration error:', error);
      const errorMsg = error.response?.data?.message || 'Registration failed';
      return { success: false, message: errorMsg };
    }
  };

  const logoutCustomer = () => {
    localStorage.removeItem('smartnest_user_token');
    localStorage.removeItem('smartnest_user');
    localStorage.removeItem('smartnest_token');
    setUserToken(null);
    setUser(null);
  };

  const value = {
    admin,
    adminToken,
    user,
    userToken,
    isAdminAuthenticated: !!adminToken,
    isUserAuthenticated: !!userToken,
    loading,
    loginAdmin,
    logoutAdmin,
    loginCustomer,
    registerCustomer,
    logoutCustomer,
    // Keep legacy login/logout names for AdminLogin.jsx compatibility
    login: loginAdmin,
    logout: logoutAdmin,
    isAuthenticated: !!adminToken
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
