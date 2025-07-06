import React, { createContext, useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUserData = localStorage.getItem('userData');

    if (storedToken && storedUserData) {
      setToken(storedToken);
      setUser(JSON.parse(storedUserData));
    }
    setLoading(false);
    console.log('AuthContext useEffect: finished loading. isLoggedIn=', !!storedToken, 'user=', storedUserData ? JSON.parse(storedUserData) : null);
  }, []);

  const login = (newToken, userData) => {
    console.log('AuthContext login: newToken=', newToken, 'userData=', userData);
    localStorage.setItem('token', newToken);
    localStorage.setItem('userData', JSON.stringify(userData));
    setToken(newToken);
    setUser(userData);
    console.log('AuthContext: User data set in state:', userData);

    // Corrigindo comparação de role para ser case-insensitive
    const role = (userData.role || '').toLowerCase();
    if (role === 'admin') {
      console.log('AuthContext: Navigating to /admin-dashboard');
      navigate('/admin-dashboard');
    } else {
      console.log('AuthContext: Navigating to /dashboard');
      navigate('/dashboard');
    }
  };

  const logout = () => {
    console.log('AuthContext logout: Clearing localStorage and navigating to /');
    localStorage.removeItem('token');
    localStorage.removeItem('userData');
    setToken(null);
    setUser(null);
    navigate('/');
  };

  const isLoggedIn = !!token;

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
